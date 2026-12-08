/* ═══════════════════════════════════════════════════════════
   LAB MAYA — Dashboard Module
   ═══════════════════════════════════════════════════════════ */

const Dashboard = (() => {

  /* ── Lab Catalog ─────────────────────────────────────────── */
  const LABS = [
    {
      id: 'biodiesel',
      name: 'Pembuatan Biodiesel dari Minyak Jelantah',
      shortName: 'Biodiesel',
      desc: 'Pelajari proses transesterifikasi minyak jelantah menjadi biodiesel secara konseptual dan virtual.',
      difficulty: 'Menengah',
      difficultyLevel: 2,
      duration: '45–60 menit',
      steps: 5,
      theme: 'lab-theme-green',
      icon: '⚗️',
      tags: ['Kimia Organik', 'Lingkungan', 'Energi Terbarukan'],
    },
    {
      id: 'titrasi',
      name: 'Titrasi Asam Basa',
      shortName: 'Titrasi',
      desc: 'Simulasikan proses titrasi untuk menentukan konsentrasi larutan asam atau basa secara virtual.',
      difficulty: 'Dasar',
      difficultyLevel: 1,
      duration: '30–45 menit',
      steps: 4,
      theme: 'lab-theme-blue',
      icon: '🧪',
      tags: ['Kimia Analitik', 'Asam Basa', 'Titrasi'],
    },
    {
      id: 'destilasi',
      name: 'Distilasi Sederhana',
      shortName: 'Distilasi',
      desc: 'Pahami konsep pemisahan campuran berdasarkan perbedaan titik didih melalui simulasi distilasi.',
      difficulty: 'Dasar',
      difficultyLevel: 1,
      duration: '35–50 menit',
      steps: 4,
      theme: 'lab-theme-purple',
      icon: '🫧',
      tags: ['Pemisahan', 'Destilasi', 'Campuran'],
    },
    {
      id: 'elektrolisis',
      name: 'Elektrolisis Larutan',
      shortName: 'Elektrolisis',
      desc: 'Eksplorasi reaksi elektrolisis pada larutan elektrolit dan identifikasi produk yang dihasilkan.',
      difficulty: 'Lanjutan',
      difficultyLevel: 3,
      duration: '50–70 menit',
      steps: 5,
      theme: 'lab-theme-orange',
      icon: '⚡',
      tags: ['Elektrokimia', 'Redoks', 'Arus Listrik'],
    },
  ];

  /* ── Render Lab Cards ────────────────────────────────────── */
  function renderLabCards(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';

    LABS.forEach(lab => {
      const progress = Storage.getLabProgress(lab.id);
      const pct = progress.completed
        ? 100
        : Math.round((progress.completedSteps?.length || 0) / lab.steps * 100);

      let statusBadge = `<span class="badge badge-gray">Belum Dimulai</span>`;
      let statusText  = 'Belum dimulai';
      let btnLabel    = 'Mulai Praktikum';
      if (progress.completed) {
        statusBadge = `<span class="badge badge-green">✓ Selesai</span>`;
        statusText  = 'Selesai';
        btnLabel    = 'Ulangi Praktikum';
      } else if (progress.currentStep > 0 || progress.startedAt) {
        statusBadge = `<span class="badge badge-orange">Sedang Berjalan</span>`;
        statusText  = `Tahap ${(progress.currentStep || 0) + 1} / ${lab.steps}`;
        btnLabel    = 'Lanjutkan';
      }

      const diffStars = '★'.repeat(lab.difficultyLevel) + '☆'.repeat(3 - lab.difficultyLevel);
      const card = document.createElement('div');
      card.className = 'lab-card';
      card.innerHTML = `
        <div class="lab-card-cover ${lab.theme}">
          <div style="font-size:3.5rem">${lab.icon}</div>
          <div class="cover-badge">${statusBadge}</div>
        </div>
        <div class="lab-card-body">
          <div class="lab-card-title">${lab.name}</div>
          <div class="lab-card-desc">${lab.desc}</div>
          <div class="lab-card-meta">
            <div class="lab-meta-item">
              <svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"/></svg>
              ${lab.duration}
            </div>
            <div class="lab-meta-item" title="Tingkat kesulitan">
              <span style="color:#f59e0b;letter-spacing:-1px">${diffStars}</span>
              ${lab.difficulty}
            </div>
            <div class="lab-meta-item">
              <svg viewBox="0 0 20 20" fill="currentColor"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/><path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clip-rule="evenodd"/></svg>
              ${lab.steps} Tahap
            </div>
          </div>
          <div class="lab-card-progress">
            <div class="lab-progress-bar">
              <div class="lab-progress-fill" style="width:${pct}%"></div>
            </div>
            <div class="lab-progress-label">${statusText} · ${pct}%</div>
          </div>
        </div>
        <div class="lab-card-footer">
          <div class="lab-status-text">${lab.tags[0]}</div>
          <button class="btn-primary btn-start-lab" data-labid="${lab.id}">
            ${btnLabel}
            <svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/></svg>
          </button>
        </div>
      `;
      container.appendChild(card);
    });
  }

  /* ── Stats ───────────────────────────────────────────────── */
  function updateStats() {
    const results = Storage.getResults();
    const done    = LABS.filter(l => Storage.getLabProgress(l.id).completed).length;
    const inProg  = LABS.filter(l => {
      const p = Storage.getLabProgress(l.id);
      return !p.completed && (p.currentStep > 0 || p.startedAt);
    }).length;

    const scores = results.map(r => r.finalGrade).filter(s => typeof s === 'number');
    const avg    = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;

    document.getElementById('stat-total').textContent  = LABS.length;
    document.getElementById('stat-done').textContent   = done;
    document.getElementById('stat-progress').textContent = inProg;
    document.getElementById('stat-avg-score').textContent = avg !== null ? avg : '-';
  }

  /* ── Activity List ───────────────────────────────────────── */
  function renderActivity() {
    const list = document.getElementById('activity-list');
    if (!list) return;
    const activities = Storage.getActivity().slice(0, 10);

    if (!activities.length) {
      list.innerHTML = '<div class="activity-empty">Belum ada aktivitas tercatat.</div>';
      return;
    }

    const colorMap = {
      login:        'blue',
      logout:       'blue',
      lab_start:    'orange',
      lab_step:     'orange',
      lab_complete: 'green',
      quiz_complete:'green',
      error:        'red',
    };

    list.innerHTML = activities.map(a => `
      <div class="activity-item">
        <div class="activity-dot ${colorMap[a.type] || 'blue'}"></div>
        <div class="activity-info">
          <div class="activity-text">${a.message}</div>
          <div class="activity-time">${formatTime(a.timestamp)}</div>
        </div>
      </div>
    `).join('');
  }

  /* ── History Table ───────────────────────────────────────── */
  function renderHistory() {
    const tbody = document.getElementById('history-tbody');
    if (!tbody) return;
    const results = Storage.getResults();

    if (!results.length) {
      tbody.innerHTML = '<tr><td colspan="7" class="table-empty">Belum ada riwayat praktikum.</td></tr>';
      return;
    }

    tbody.innerHTML = results.map(r => {
      const grade = typeof r.finalGrade === 'number' ? r.finalGrade : '-';
      const badgeCls = r.completed ? 'badge-green' : 'badge-orange';
      const statusTxt = r.completed ? 'Selesai' : 'Parsial';
      return `
        <tr>
          <td>${new Date(r.savedAt).toLocaleDateString('id-ID', { day:'2-digit', month:'short', year:'numeric', hour:'2-digit', minute:'2-digit' })}</td>
          <td>${r.labName || r.labId}</td>
          <td>${r.practiceScore ?? '-'}</td>
          <td>${r.quizScore ?? '-'}</td>
          <td style="font-weight:700">${grade}</td>
          <td>${r.predikat || '-'}</td>
          <td><span class="badge ${badgeCls}">${statusTxt}</span></td>
        </tr>
      `;
    }).join('');
  }

  /* ── Safety Panel ────────────────────────────────────────── */
  function renderSafety() {
    const container = document.getElementById('safety-content');
    if (!container) return;
    container.innerHTML = `
      <div class="safety-section">
        <div class="safety-section-header">
          <div class="safety-section-icon" style="background:#fef3c7;font-size:1.25rem">🦺</div>
          <div>
            <h3>Alat Pelindung Diri (APD)</h3>
            <p style="font-size:.8125rem;color:var(--clr-text-2)">Harus digunakan sebelum memasuki area laboratorium</p>
          </div>
        </div>
        <div class="safety-checklist">
          ${['Jas Laboratorium (Lab Coat)','Kacamata Pelindung (Safety Goggles)','Sarung Tangan Nitril','Sepatu Tertutup (Closed-toe Shoes)','Masker Pelindung','Rambut Diikat / Jilbab Rapi'].map(item => `
            <label class="safety-check-item">
              <input type="checkbox"> ${item}
            </label>
          `).join('')}
        </div>
      </div>

      <div class="safety-section">
        <div class="safety-section-header">
          <div class="safety-section-icon" style="background:#fee2e2;font-size:1.25rem">⚠️</div>
          <div>
            <h3>Simbol Bahaya Kimia</h3>
            <p style="font-size:.8125rem;color:var(--clr-text-2)">Kenali simbol ini sebelum menangani bahan kimia</p>
          </div>
        </div>
        <div class="hazard-grid">
          ${[
            ['🔥','Mudah Terbakar'],['💀','Beracun'],['⚡','Korosif'],['🧨','Eksplosif'],
            ['🌊','Berbahaya bagi Lingkungan'],['☢️','Radioaktif'],['🤧','Iritan'],['🫁','Berbahaya bagi Kesehatan'],
          ].map(([sym, lbl]) => `
            <div class="hazard-item">
              <div class="hazard-symbol">${sym}</div>
              <span style="font-size:.75rem;font-weight:600">${lbl}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="safety-section">
        <div class="safety-section-header">
          <div class="safety-section-icon" style="background:#d1fae5;font-size:1.25rem">📋</div>
          <div>
            <h3>Prosedur Keselamatan Umum</h3>
          </div>
        </div>
        <div class="safety-checklist">
          ${[
            'Baca MSDS / LDK bahan kimia sebelum digunakan',
            'Jangan makan, minum, atau merokok di dalam laboratorium',
            'Laporkan segera jika terjadi kecelakaan kepada pengawas',
            'Cuci tangan setelah selesai praktikum',
            'Buang limbah kimia sesuai prosedur yang ditetapkan',
            'Pastikan semua alat dalam kondisi bersih sebelum dan sesudah digunakan',
            'Jangan bekerja sendirian tanpa pengawasan guru',
            'Ketahui lokasi APAR, kotak P3K, dan jalur evakuasi',
          ].map(item => `
            <label class="safety-check-item">
              <input type="checkbox"> ${item}
            </label>
          `).join('')}
        </div>
      </div>

      <div class="safety-section">
        <div class="safety-section-header">
          <div class="safety-section-icon" style="background:#dbeafe;font-size:1.25rem">🏥</div>
          <div>
            <h3>Pertolongan Pertama</h3>
          </div>
        </div>
        <div class="safety-checklist">
          ${[
            '🧪 Bahan kimia mengenai kulit: segera bilas dengan air mengalir minimal 15 menit',
            '👁️ Bahan kimia mengenai mata: bilas dengan air bersih, segera ke dokter',
            '🔥 Luka bakar ringan: dinginkan dengan air mengalir, jangan gunakan es',
            '💨 Terhirup uap berbahaya: segera bawa ke tempat dengan udara segar',
          ].map(item => `
            <div class="safety-check-item" style="cursor:default">${item}</div>
          `).join('')}
        </div>
      </div>
    `;
  }

  /* ── Greeting ────────────────────────────────────────────── */
  function updateGreeting() {
    const user = Auth.getCurrentUser();
    if (!user) return;

    const hour = new Date().getHours();
    let greet = 'Selamat Malam';
    if (hour < 10) greet = 'Selamat Pagi';
    else if (hour < 15) greet = 'Selamat Siang';
    else if (hour < 18) greet = 'Selamat Sore';

    document.getElementById('greeting-text').textContent = greet + ',';
    document.getElementById('greeting-name').textContent = user.name;
    document.getElementById('greeting-class').textContent = user.kelas;

    document.getElementById('sidebar-name').textContent   = user.name;
    document.getElementById('sidebar-class').textContent  = user.kelas;
    document.getElementById('sidebar-avatar').textContent = user.name[0].toUpperCase();
    document.getElementById('topbar-avatar').textContent  = user.name[0].toUpperCase();
  }

  /* ── Clock ───────────────────────────────────────────────── */
  function startClock() {
    const clockEl = document.getElementById('topbar-clock');
    if (!clockEl) return;
    const tick = () => {
      clockEl.textContent = new Date().toLocaleString('id-ID', {
        weekday: 'short', day: '2-digit', month: 'short',
        hour: '2-digit', minute: '2-digit', second: '2-digit',
      });
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ── Navigation ──────────────────────────────────────────── */
  function setupNav() {
    document.querySelectorAll('[data-nav]').forEach(el => {
      el.addEventListener('click', e => {
        e.preventDefault();
        navigateTo(el.dataset.nav);
        // Mobile: close sidebar
        document.getElementById('sidebar').classList.remove('open');
        document.getElementById('sidebar-overlay')?.classList.remove('active');
      });
    });

    // Mobile sidebar toggle
    document.getElementById('topbar-menu')?.addEventListener('click', () => {
      document.getElementById('sidebar').classList.toggle('open');
      let overlay = document.getElementById('sidebar-overlay');
      if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'sidebar-overlay';
        overlay.className = 'sidebar-overlay';
        overlay.addEventListener('click', () => {
          document.getElementById('sidebar').classList.remove('open');
          overlay.classList.remove('active');
        });
        document.getElementById('screen-dashboard').appendChild(overlay);
      }
      overlay.classList.toggle('active');
    });

    document.getElementById('sidebar-close')?.addEventListener('click', () => {
      document.getElementById('sidebar').classList.remove('open');
      document.getElementById('sidebar-overlay')?.classList.remove('active');
    });
  }

  function navigateTo(panelId) {
    document.querySelectorAll('.content-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

    const panel = document.getElementById('panel-' + panelId);
    const navEl = document.querySelector(`[data-nav="${panelId}"]`);
    if (panel) panel.classList.add('active');
    if (navEl) navEl.classList.add('active');

    const titleMap = {
      dashboard: 'Dashboard',
      'lab-list': 'Laboratorium',
      history:   'Riwayat Praktikum',
      safety:    'K3 & Keselamatan',
    };
    const topbarTitle = document.getElementById('topbar-title');
    if (topbarTitle) topbarTitle.textContent = titleMap[panelId] || 'LAB MAYA';

    // Refresh data
    if (panelId === 'dashboard') {
      updateStats();
      renderLabCards('lab-cards-grid');
      renderActivity();
    } else if (panelId === 'lab-list') {
      renderLabCards('lab-cards-list');
    } else if (panelId === 'history') {
      renderHistory();
    } else if (panelId === 'safety') {
      renderSafety();
    }
  }

  /* ── Init ────────────────────────────────────────────────── */
  function init() {
    updateGreeting();
    startClock();
    setupNav();
    updateStats();
    renderLabCards('lab-cards-grid');
    renderActivity();
  }

  /* ── Helpers ─────────────────────────────────────────────── */
  function formatTime(isoString) {
    const d = new Date(isoString);
    const now = new Date();
    const diff = Math.floor((now - d) / 1000);
    if (diff < 60) return 'Baru saja';
    if (diff < 3600) return `${Math.floor(diff/60)} menit lalu`;
    if (diff < 86400) return `${Math.floor(diff/3600)} jam lalu`;
    return d.toLocaleDateString('id-ID', { day:'2-digit', month:'short' });
  }

  function getLab(labId) {
    return LABS.find(l => l.id === labId) || null;
  }

  return { init, navigateTo, getLab, LABS, updateStats, renderLabCards, renderActivity, renderHistory };
})();
