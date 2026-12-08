/* ═══════════════════════════════════════════════════════════
   LAB MAYA — Quiz Module
   ═══════════════════════════════════════════════════════════ */

const Quiz = (() => {

  /* ── State ─────────────────────────────────────────────── */
  let state = {
    labId:          null,
    questions:      [],
    current:        0,
    answers:        {},     // questionIdx → answerIdx
    practiceScore:  0,
    duration:       0,
    timerInterval:  null,
    timeLeft:       20 * 60, // 20 minutes
    startedAt:      null,
  };

  /* ── Start ──────────────────────────────────────────────── */
  function start(labId, practiceScore, duration) {
    const labData = SimulationData.getLab(labId);
    if (!labData || !labData.quiz) return;

    state.labId        = labId;
    state.questions    = shuffleArray([...labData.quiz]);
    state.current      = 0;
    state.answers      = {};
    state.practiceScore = practiceScore;
    state.duration     = duration;
    state.timeLeft     = 20 * 60;
    state.startedAt    = new Date().toISOString();

    // Header
    document.getElementById('quiz-title').textContent    = `Evaluasi: ${labData.name}`;
    document.getElementById('quiz-subtitle').textContent = `${state.questions.length} pertanyaan — waktu 20 menit`;
    document.getElementById('quiz-q-total').textContent  = state.questions.length;

    renderQuestion(0);
    renderDots();
    startTimer();

    App.showScreen('quiz');
  }

  /* ── Render Question ────────────────────────────────────── */
  function renderQuestion(idx) {
    const q   = state.questions[idx];
    const wrap = document.getElementById('quiz-question-wrap');
    if (!wrap || !q) return;

    state.current = idx;

    document.getElementById('quiz-q-current').textContent = idx + 1;

    const pct = Math.round((idx + 1) / state.questions.length * 100);
    document.getElementById('quiz-progress-fill').style.width = pct + '%';

    const letters = ['A', 'B', 'C', 'D', 'E'];
    const selectedAnswer = state.answers[idx];

    wrap.innerHTML = `
      <div class="quiz-q-num">Soal ${idx + 1} dari ${state.questions.length}</div>
      <div class="quiz-q-text">${q.q}</div>
      <div class="quiz-options">
        ${q.options.map((opt, i) => `
          <div class="quiz-option ${selectedAnswer === i ? 'selected' : ''}"
               data-option="${i}" onclick="Quiz.selectOption(${i})">
            <div class="quiz-opt-letter">${letters[i]}</div>
            <span>${opt}</span>
          </div>
        `).join('')}
      </div>
    `;

    // Nav buttons
    document.getElementById('quiz-prev-btn').disabled = idx === 0;
    const nextBtn = document.getElementById('quiz-next-btn');
    if (idx === state.questions.length - 1) {
      nextBtn.innerHTML = `Selesai <svg viewBox="0 0 20 20" fill="currentColor" style="width:1rem;height:1rem"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l3-3z" clip-rule="evenodd"/></svg>`;
    } else {
      nextBtn.innerHTML = `Selanjutnya <svg viewBox="0 0 20 20" fill="currentColor" style="width:1rem;height:1rem"><path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/></svg>`;
    }

    updateDots();
  }

  /* ── Option Selection ───────────────────────────────────── */
  function selectOption(optionIdx) {
    state.answers[state.current] = optionIdx;

    document.querySelectorAll('.quiz-option').forEach((el, i) => {
      el.classList.toggle('selected', i === optionIdx);
    });

    updateDots();
    Storage.saveQuizState({ ...state, questions: state.questions.map(q => ({ ...q })) });
  }

  /* ── Navigation ─────────────────────────────────────────── */
  function setupNavigation() {
    document.getElementById('quiz-prev-btn')?.addEventListener('click', () => {
      if (state.current > 0) renderQuestion(state.current - 1);
    });

    document.getElementById('quiz-next-btn')?.addEventListener('click', () => {
      if (state.current < state.questions.length - 1) {
        renderQuestion(state.current + 1);
      } else {
        confirmSubmit();
      }
    });
  }

  function confirmSubmit() {
    const answered = Object.keys(state.answers).length;
    const total    = state.questions.length;
    const unanswered = total - answered;

    if (unanswered > 0) {
      if (!confirm(`Masih ada ${unanswered} soal yang belum dijawab. Kumpulkan sekarang?`)) return;
    }

    submitQuiz();
  }

  /* ── Submit & Score ─────────────────────────────────────── */
  function submitQuiz() {
    clearTimer();

    let correct = 0;
    state.questions.forEach((q, i) => {
      if (state.answers[i] === q.answer) correct++;
    });

    const quizScore    = Math.round(correct / state.questions.length * 100);
    const finalGrade   = Math.round(state.practiceScore * 0.4 + quizScore * 0.6);
    const predikat     = getPredikat(finalGrade);
    const timeSpent    = 20 * 60 - state.timeLeft;
    const totalDuration = state.duration + timeSpent;

    const labData = SimulationData.getLab(state.labId);

    // Save result
    const result = Storage.saveResult({
      labId:         state.labId,
      labName:       labData.name,
      practiceScore: state.practiceScore,
      quizScore,
      finalGrade,
      predikat,
      correct,
      total:         state.questions.length,
      answers:       state.answers,
      duration:      totalDuration,
      completed:     true,
    });

    // Mark lab as complete
    Storage.saveLabProgress(state.labId, {
      ...Storage.getLabProgress(state.labId),
      completed: true,
    });

    Storage.logActivity('quiz_complete',
      `Kuis selesai: ${labData.name} — Nilai ${finalGrade} (${predikat})`,
      state.labId
    );
    Storage.clearQuizState();

    // Try sync to sheets (non-blocking)
    const user = Auth.getCurrentUser();
    Storage.syncToSheets({
      name: user?.name, kelas: user?.kelas,
      labId: state.labId,
      practiceScore: state.practiceScore,
      quizScore, finalGrade,
      timestamp: new Date().toLocaleString('id-ID'),
      status: 'Selesai',
    });

    // Show results
    Results.show({
      labId: state.labId, labName: labData.name,
      practiceScore: state.practiceScore,
      quizScore, finalGrade, predikat,
      correct, total: state.questions.length,
      duration: totalDuration,
      questions: state.questions,
      answers:   state.answers,
    });
  }

  /* ── Timer ──────────────────────────────────────────────── */
  function startTimer() {
    clearTimer();
    updateTimerDisplay();
    state.timerInterval = setInterval(() => {
      state.timeLeft--;
      updateTimerDisplay();
      if (state.timeLeft <= 0) {
        clearTimer();
        App.showToast('Waktu habis! Kuis dikumpulkan otomatis.', 'warning');
        submitQuiz();
      }
      if (state.timeLeft <= 60) {
        document.querySelector('.quiz-timer-box')?.classList.add('urgent');
      }
    }, 1000);
  }

  function clearTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function updateTimerDisplay() {
    const m  = String(Math.floor(state.timeLeft / 60)).padStart(2, '0');
    const s  = String(state.timeLeft % 60).padStart(2, '0');
    const el = document.getElementById('quiz-timer');
    if (el) el.textContent = `${m}:${s}`;
  }

  /* ── Dots ───────────────────────────────────────────────── */
  function renderDots() {
    const container = document.getElementById('quiz-dots');
    if (!container) return;
    container.innerHTML = state.questions.map((_, i) => `
      <div class="quiz-dot" data-idx="${i}" onclick="Quiz.goToQuestion(${i})"></div>
    `).join('');
    updateDots();
  }

  function updateDots() {
    document.querySelectorAll('.quiz-dot').forEach((dot, i) => {
      dot.classList.remove('answered', 'current');
      if (i === state.current) dot.classList.add('current');
      else if (state.answers[i] !== undefined) dot.classList.add('answered');
    });
  }

  function goToQuestion(idx) {
    renderQuestion(idx);
  }

  /* ── Helpers ────────────────────────────────────────────── */
  function getPredikat(score) {
    if (score >= 93) return 'A (Istimewa)';
    if (score >= 85) return 'B+ (Sangat Baik)';
    if (score >= 75) return 'B (Baik)';
    if (score >= 65) return 'C+ (Cukup Baik)';
    if (score >= 55) return 'C (Cukup)';
    return 'D (Perlu Bimbingan)';
  }

  function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  /* ── Init ───────────────────────────────────────────────── */
  function init() {
    setupNavigation();
  }

  return { start, init, selectOption, goToQuestion, getPredikat };
})();


/* ═══════════════════════════════════════════════════════════
   RESULTS MODULE
═══════════════════════════════════════════════════════════ */
const Results = (() => {

  let _data = null;

  function show(data) {
    _data = data;
    const container = document.getElementById('results-container');
    if (!container) return;

    const gradeColor = data.finalGrade >= 85 ? '#10b981'
                     : data.finalGrade >= 65 ? '#f59e0b'
                     : '#ef4444';

    const user = Auth.getCurrentUser();

    container.innerHTML = `
      <div class="results-header">
        <div class="results-grade-circle" style="border-color:${gradeColor}80;background:${gradeColor}20">
          <span class="results-grade-score" style="color:${gradeColor}">${data.finalGrade}</span>
          <span class="results-grade-label">Nilai Akhir</span>
        </div>
        <div class="results-predikat">${data.predikat}</div>
        <div class="results-student-name">${user?.name || 'Siswa'}</div>
        <div class="results-lab-name">${data.labName}</div>
      </div>

      <div class="results-body">
        <div class="results-scores-grid">
          <div class="results-score-card">
            <span class="results-score-val">${data.practiceScore}</span>
            <span class="results-score-lbl">Skor Simulasi</span>
          </div>
          <div class="results-score-card">
            <span class="results-score-val">${data.quizScore}</span>
            <span class="results-score-lbl">Nilai Kuis</span>
          </div>
          <div class="results-score-card">
            <span class="results-score-val" style="color:${gradeColor}">${data.finalGrade}</span>
            <span class="results-score-lbl">Nilai Akhir</span>
          </div>
        </div>

        <div class="results-info-list">
          <div class="results-info-row">
            <span>Nama Siswa</span>
            <span>${user?.name || '-'}</span>
          </div>
          <div class="results-info-row">
            <span>Kelas</span>
            <span>${user?.kelas || '-'}</span>
          </div>
          <div class="results-info-row">
            <span>Laboratorium</span>
            <span>${data.labName}</span>
          </div>
          <div class="results-info-row">
            <span>Jawaban Benar</span>
            <span>${data.correct} / ${data.total} soal</span>
          </div>
          <div class="results-info-row">
            <span>Bobot Penilaian</span>
            <span>Simulasi 40% + Kuis 60%</span>
          </div>
          <div class="results-info-row">
            <span>Durasi Praktikum</span>
            <span>${formatDuration(data.duration)}</span>
          </div>
          <div class="results-info-row">
            <span>Tanggal</span>
            <span>${new Date().toLocaleDateString('id-ID', { weekday:'short', day:'2-digit', month:'long', year:'numeric' })}</span>
          </div>
        </div>

        <div class="results-actions">
          <button class="btn-secondary" id="btn-review-quiz">
            <svg viewBox="0 0 20 20" fill="currentColor" style="width:1rem;height:1rem"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/><path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clip-rule="evenodd"/></svg>
            Lihat Pembahasan
          </button>
          <button class="btn-secondary" id="btn-retry-lab">
            <svg viewBox="0 0 20 20" fill="currentColor" style="width:1rem;height:1rem"><path fill-rule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clip-rule="evenodd"/></svg>
            Ulangi Praktikum
          </button>
          <button class="btn-primary" id="btn-back-dashboard">
            <svg viewBox="0 0 20 20" fill="currentColor" style="width:1rem;height:1rem"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/></svg>
            Dashboard
          </button>
          <button class="btn-secondary" id="btn-print-result">
            <svg viewBox="0 0 20 20" fill="currentColor" style="width:1rem;height:1rem"><path fill-rule="evenodd" d="M5 4v3H4a2 2 0 00-2 2v3a2 2 0 002 2h1v2a2 2 0 002 2h6a2 2 0 002-2v-2h1a2 2 0 002-2V9a2 2 0 00-2-2h-1V4a2 2 0 00-2-2H7a2 2 0 00-2 2zm8 0H7v3h6V4zm0 8H7v4h6v-4z" clip-rule="evenodd"/></svg>
            Cetak
          </button>
        </div>
      </div>
    `;

    // Bind buttons
    document.getElementById('btn-review-quiz').addEventListener('click', showReview);
    document.getElementById('btn-retry-lab').addEventListener('click', () => {
      Storage.clearLabProgress(data.labId);
      Laboratory.startLab(data.labId);
    });
    document.getElementById('btn-back-dashboard').addEventListener('click', () => {
      App.showScreen('dashboard');
      Dashboard.navigateTo('dashboard');
      Dashboard.updateStats();
      Dashboard.renderLabCards('lab-cards-grid');
      Dashboard.renderActivity();
    });
    document.getElementById('btn-print-result').addEventListener('click', printResult);

    App.showScreen('results');
  }

  function showReview() {
    if (!_data) return;
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const body = document.getElementById('modal-review-body');

    body.innerHTML = _data.questions.map((q, i) => {
      const userAns = _data.answers[i];
      const isCorrect = userAns === q.answer;
      return `
        <div class="review-item ${isCorrect ? 'correct' : 'wrong'}">
          <div class="review-q-num">Soal ${i + 1} · ${isCorrect ? '✓ Benar' : '✗ Salah'}</div>
          <div class="review-q-text">${q.q}</div>
          ${userAns !== undefined ? `
            <div class="review-answer-row">
              <span>Jawaban Anda:</span>
              <span>${letters[userAns]}. ${q.options[userAns]}</span>
            </div>
          ` : '<div class="review-answer-row"><span>Jawaban Anda:</span><span style="color:var(--clr-text-3)">Tidak dijawab</span></div>'}
          ${!isCorrect ? `
            <div class="review-answer-row">
              <span>Jawaban Benar:</span>
              <span style="color:var(--clr-success);font-weight:700">${letters[q.answer]}. ${q.options[q.answer]}</span>
            </div>
          ` : ''}
          <div class="review-explanation">${q.explanation}</div>
        </div>
      `;
    }).join('');

    document.getElementById('modal-review').classList.add('active');
  }

  function printResult() {
    window.print();
  }

  function formatDuration(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    if (h > 0) return `${h}j ${m}m ${s}d`;
    if (m > 0) return `${m} menit ${s} detik`;
    return `${s} detik`;
  }

  return { show };
})();
