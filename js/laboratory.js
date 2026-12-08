/* ═══════════════════════════════════════════════════════════
   LAB MAYA — Laboratory Module
   Handles virtual lab UI, drag-and-drop, step progression.
   ═══════════════════════════════════════════════════════════ */

const Laboratory = (() => {

  /* ── State ─────────────────────────────────────────────── */
  let state = {
    labId:          null,
    labData:        null,
    currentStep:    0,
    completedSteps: [],
    benchItems:     [],     // { id, name, icon, x, y }
    activeTab:      'alat',
    tasksDone:      {},     // stepIdx -> Set of task ids
    startedAt:      null,
    timerInterval:  null,
    elapsedSeconds: 0,
    practiceScore:  0,
    errorCount:     0,
  };

  /* ── Init ───────────────────────────────────────────────── */
  function open(labId) {
    const labData = SimulationData.getLab(labId);
    if (!labData) return;

    // Load saved progress
    const saved = Storage.getLabProgress(labId);

    state.labId          = labId;
    state.labData        = labData;
    state.currentStep    = saved.currentStep || 0;
    state.completedSteps = saved.completedSteps || [];
    state.benchItems     = saved.benchItems || [];
    state.tasksDone      = saved.tasksDone || {};
    state.startedAt      = saved.startedAt || new Date().toISOString();
    state.elapsedSeconds = saved.elapsedSeconds || 0;
    state.practiceScore  = saved.practiceScore || 0;
    state.errorCount     = saved.errorCount || 0;
    state.activeTab      = 'alat';

    // Build lab screen
    buildInventory();
    renderStep(state.currentStep);
    renderBenchItems();
    setupDragDrop();
    setupControls();
    startTimer();
    updateProgress();
    updateLog('Sesi laboratorium dimulai.', 'info');
    if (saved.startedAt) {
      updateLog(`Melanjutkan dari tahap ${state.currentStep + 1}.`, 'info');
    }

    // Header
    document.getElementById('lab-header-name').textContent = labData.name;
    document.getElementById('lab-header-sub').textContent  = `${labData.steps.length} Tahap Praktikum`;
  }

  /* ── Inventory ──────────────────────────────────────────── */
  function buildInventory() {
    const { labData, activeTab } = state;
    const list = document.getElementById('inventory-list');
    if (!list) return;

    const items = activeTab === 'alat'
      ? labData.inventory.alat
      : labData.inventory.bahan;

    // Group by category
    const groups = {};
    items.forEach(item => {
      if (!groups[item.category]) groups[item.category] = [];
      groups[item.category].push(item);
    });

    list.innerHTML = '';
    Object.entries(groups).forEach(([cat, groupItems]) => {
      const label = document.createElement('div');
      label.className = 'inv-category-label';
      label.textContent = cat;
      list.appendChild(label);

      groupItems.forEach(item => {
        const el = document.createElement('div');
        el.className = 'inv-item';
        el.draggable = true;
        el.dataset.itemId = item.id;
        el.innerHTML = `
          <div class="inv-item-icon">${item.icon}</div>
          <div class="inv-item-info">
            <div class="inv-item-name">${item.name}</div>
            <div class="inv-item-sub">${item.category}</div>
          </div>
          <div class="inv-item-drag">⠿</div>
        `;

        // Drag start
        el.addEventListener('dragstart', e => {
          e.dataTransfer.setData('itemId', item.id);
          e.dataTransfer.setData('source', 'inventory');
          e.currentTarget.style.opacity = '0.5';
        });
        el.addEventListener('dragend', e => {
          e.currentTarget.style.opacity = '';
        });

        // Click for info
        el.addEventListener('click', () => showItemInfo(item));

        list.appendChild(el);
      });
    });
  }

  function showItemInfo(item) {
    const panel = document.getElementById('item-info-panel');
    if (!panel) return;

    // Highlight selected
    document.querySelectorAll('.inv-item').forEach(el =>
      el.classList.toggle('selected', el.dataset.itemId === item.id)
    );

    const hazardHtml = item.hazard
      ? `<div style="margin-top:.5rem;padding:.4rem .6rem;background:var(--clr-warning-lt);border-radius:var(--radius-sm);font-size:.75rem;font-weight:600;color:#92400e">⚠️ ${item.hazard}</div>`
      : '';

    panel.innerHTML = `
      <div class="item-info-content">
        <h4>${item.icon} ${item.name}</h4>
        <p>${item.func}</p>
        ${hazardHtml}
      </div>
    `;
  }

  /* ── Bench / Drag-Drop ──────────────────────────────────── */
  function setupDragDrop() {
    const bench = document.getElementById('lab-bench');
    if (!bench) return;

    bench.addEventListener('dragover', e => {
      e.preventDefault();
      bench.classList.add('drag-over');
    });
    bench.addEventListener('dragleave', () => bench.classList.remove('drag-over'));

    bench.addEventListener('drop', e => {
      e.preventDefault();
      bench.classList.remove('drag-over');

      const itemId = e.dataTransfer.getData('itemId');
      const source = e.dataTransfer.getData('source');

      if (!itemId) return;

      const rect  = bench.getBoundingClientRect();
      const x = Math.max(10, Math.min(e.clientX - rect.left - 30, rect.width  - 70));
      const y = Math.max(10, Math.min(e.clientY - rect.top  - 30, rect.height - 90));

      if (source === 'inventory') {
        addItemToBench(itemId, x, y);
      }
    });

    // Touch support (mobile)
    setupTouchDragDrop();
  }

  function setupTouchDragDrop() {
    // Simple touch: tap item → then tap bench
    let selectedItem = null;

    document.addEventListener('click', e => {
      const invItem = e.target.closest('.inv-item');
      if (invItem) {
        selectedItem = invItem.dataset.itemId;
        document.querySelectorAll('.inv-item').forEach(el => el.classList.remove('touch-selected'));
        invItem.classList.add('touch-selected');
        App.showToast('Item dipilih — ketuk area meja untuk menempatkan', 'info', 2000);
        return;
      }

      const bench = document.getElementById('lab-bench');
      if (bench && bench.contains(e.target) && selectedItem) {
        const rect = bench.getBoundingClientRect();
        const x = Math.max(10, Math.min(e.clientX - rect.left - 30, rect.width  - 70));
        const y = Math.max(10, Math.min(e.clientY - rect.top  - 30, rect.height - 90));
        addItemToBench(selectedItem, x, y);
        selectedItem = null;
        document.querySelectorAll('.inv-item').forEach(el => el.classList.remove('touch-selected'));
      }
    });
  }

  function addItemToBench(itemId, x, y) {
    const allItems = [
      ...state.labData.inventory.alat,
      ...state.labData.inventory.bahan,
    ];
    const item = allItems.find(i => i.id === itemId);
    if (!item) return;

    // Check for error scenario
    const step = state.labData.steps[state.currentStep];
    if (step.errorScenario && step.errorScenario.wrongItem === itemId) {
      state.errorCount++;
      saveProgress();
      showErrorModal(step.errorScenario);
      updateLog(`⚠️ Kesalahan: ${step.errorScenario.errorTitle}`, 'error');
      return;
    }

    // Add to bench state
    const benchObj = { id: itemId + '_' + Date.now(), itemId, name: item.name, icon: item.icon, x, y };
    state.benchItems.push(benchObj);

    // Check tasks
    checkTaskCompletion(itemId);

    // Render
    renderBenchItem(benchObj);

    // Hide hint if items on bench
    document.getElementById('drop-hint')?.classList.add('hidden');

    updateLog(`${item.icon} ${item.name} ditambahkan ke meja.`, 'success');
    saveProgress();
  }

  function renderBenchItem(obj) {
    const container = document.getElementById('bench-items');
    if (!container) return;

    const el = document.createElement('div');
    el.className = 'bench-object placed';
    el.id = 'bench-obj-' + obj.id;
    el.style.left = obj.x + 'px';
    el.style.top  = obj.y + 'px';
    el.innerHTML  = `
      <div class="bench-obj-icon">${obj.icon}</div>
      <div class="bench-obj-label">${obj.name}</div>
    `;

    // Click for modal info
    el.addEventListener('click', () => {
      const allItems = [...state.labData.inventory.alat, ...state.labData.inventory.bahan];
      const item = allItems.find(i => i.id === obj.itemId);
      if (item) openItemModal(item);
    });

    // Drag on bench
    makeDraggableOnBench(el, obj);

    container.appendChild(el);
  }

  function makeDraggableOnBench(el, obj) {
    let startX, startY, startLeft, startTop, isDragging = false;

    const onMouseDown = e => {
      if (e.button !== 0) return;
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      startLeft = parseInt(el.style.left) || 0;
      startTop  = parseInt(el.style.top)  || 0;
      el.classList.add('dragging');
      e.preventDefault();
    };

    const onMouseMove = e => {
      if (!isDragging) return;
      const bench = document.getElementById('lab-bench');
      const rect  = bench.getBoundingClientRect();
      const newX  = Math.max(0, Math.min(startLeft + e.clientX - startX, rect.width  - 70));
      const newY  = Math.max(0, Math.min(startTop  + e.clientY - startY, rect.height - 90));
      el.style.left = newX + 'px';
      el.style.top  = newY + 'px';
      obj.x = newX;
      obj.y = newY;
    };

    const onMouseUp = () => {
      if (!isDragging) return;
      isDragging = false;
      el.classList.remove('dragging');
      saveProgress();
    };

    el.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  }

  function renderBenchItems() {
    const container = document.getElementById('bench-items');
    if (!container) return;
    container.innerHTML = '';
    state.benchItems.forEach(obj => renderBenchItem(obj));

    if (state.benchItems.length > 0) {
      document.getElementById('drop-hint')?.classList.add('hidden');
    }
  }

  /* ── Task Completion ────────────────────────────────────── */
  function checkTaskCompletion(itemId) {
    const step      = state.labData.steps[state.currentStep];
    const stepIdx   = state.currentStep;
    if (!state.tasksDone[stepIdx]) state.tasksDone[stepIdx] = [];

    const task = step.tasks.find(t => t.itemRequired === itemId);
    if (task && !state.tasksDone[stepIdx].includes(task.id)) {
      state.tasksDone[stepIdx].push(task.id);
      renderTaskList();
      App.showToast(`✓ Tugas: ${task.text}`, 'success', 2500);
    }

    // Check if all tasks done
    const allDone = step.tasks.every(t => state.tasksDone[stepIdx]?.includes(t.id));
    if (allDone && !state.completedSteps.includes(stepIdx)) {
      App.showToast(`🎉 Semua tugas tahap ${stepIdx + 1} selesai!`, 'success', 3000);
      updateLog(`✅ Semua tugas Tahap ${stepIdx + 1} diselesaikan.`, 'success');
      enableNextBtn();
    }
  }

  function renderTaskList() {
    const container = document.getElementById('guide-tasks');
    if (!container) return;
    const step    = state.labData.steps[state.currentStep];
    const stepIdx = state.currentStep;
    const done    = state.tasksDone[stepIdx] || [];

    container.innerHTML = step.tasks.map(task => {
      const isDone = done.includes(task.id);
      return `
        <div class="guide-task-item ${isDone ? 'done' : ''}">
          <div class="task-check"></div>
          <span>${task.text}</span>
        </div>
      `;
    }).join('');
  }

  /* ── Step Rendering ─────────────────────────────────────── */
  function renderStep(stepIdx) {
    const step = state.labData.steps[stepIdx];
    if (!step) return;

    document.getElementById('guide-step-badge').textContent = step.badge;
    document.getElementById('guide-step-title').textContent = step.title;
    document.getElementById('guide-step-desc').textContent  = step.desc;

    // Science box
    const sci = document.getElementById('guide-science');
    if (sci) {
      sci.innerHTML = `
        <h4>${step.science.title}</h4>
        <p>${step.science.text.replace(/\n/g, '<br>')}</p>
      `;
    }

    // Tasks
    renderTaskList();

    // Step counter
    document.getElementById('step-current').textContent = stepIdx + 1;
    document.getElementById('step-total').textContent   = state.labData.steps.length;

    // Buttons
    document.getElementById('step-prev-btn').disabled = stepIdx === 0;

    const allDone = step.tasks.every(t => (state.tasksDone[stepIdx] || []).includes(t.id));
    const nextBtn = document.getElementById('step-next-btn');
    const isLast  = stepIdx === state.labData.steps.length - 1;

    if (isLast && allDone) {
      nextBtn.textContent = 'Selesai Praktikum';
      nextBtn.innerHTML  += ` <svg viewBox="0 0 20 20" fill="currentColor" style="width:1rem;height:1rem"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l3-3z" clip-rule="evenodd"/></svg>`;
    }
    nextBtn.disabled = !allDone;

    // Status
    document.getElementById('work-status-text').textContent = `Tahap ${stepIdx + 1}: ${step.title}`;

    updateProgress();
  }

  function enableNextBtn() {
    const nextBtn = document.getElementById('step-next-btn');
    if (!nextBtn) return;
    nextBtn.disabled = false;

    const isLast = state.currentStep === state.labData.steps.length - 1;
    if (isLast) {
      nextBtn.innerHTML = `Selesai Praktikum <svg viewBox="0 0 20 20" fill="currentColor" style="width:1rem;height:1rem"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l3-3z" clip-rule="evenodd"/></svg>`;
    } else {
      nextBtn.innerHTML = `Selanjutnya <svg viewBox="0 0 20 20" fill="currentColor" style="width:1rem;height:1rem"><path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/></svg>`;
    }
  }

  /* ── Progress ───────────────────────────────────────────── */
  function updateProgress() {
    const totalSteps = state.labData.steps.length;
    const done       = state.completedSteps.length;
    const pct        = Math.round(done / totalSteps * 100);

    document.getElementById('guide-progress-fill').style.width = pct + '%';
    document.getElementById('guide-progress-pct').textContent  = pct + '%';
  }

  /* ── Controls ───────────────────────────────────────────── */
  function setupControls() {
    document.getElementById('step-next-btn')?.addEventListener('click', goNext);
    document.getElementById('step-prev-btn')?.addEventListener('click', goPrev);
    document.getElementById('lab-reset-btn')?.addEventListener('click', resetLab);

    // Inventory tabs
    document.querySelectorAll('.inv-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        state.activeTab = tab.dataset.tab;
        document.querySelectorAll('.inv-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        buildInventory();
      });
    });

    // Inventory search
    document.getElementById('inventory-search')?.addEventListener('input', e => {
      filterInventory(e.target.value);
    });
  }

  function filterInventory(query) {
    const q = query.toLowerCase().trim();
    document.querySelectorAll('.inv-item').forEach(el => {
      const name = el.querySelector('.inv-item-name')?.textContent.toLowerCase() || '';
      el.style.display = name.includes(q) ? '' : 'none';
    });
    document.querySelectorAll('.inv-category-label').forEach(label => {
      label.style.display = '';
    });
  }

  function goNext() {
    const totalSteps = state.labData.steps.length;
    const stepIdx    = state.currentStep;

    // Mark current step complete
    if (!state.completedSteps.includes(stepIdx)) {
      state.completedSteps.push(stepIdx);
    }

    if (stepIdx >= totalSteps - 1) {
      // All done — go to quiz
      finishLab();
      return;
    }

    state.currentStep++;
    state.benchItems = [];    // Clear bench for next step
    document.getElementById('bench-items').innerHTML = '';
    document.getElementById('drop-hint')?.classList.remove('hidden');
    renderStep(state.currentStep);
    updateProgress();
    saveProgress();
    Storage.logActivity('lab_step', `Melanjutkan ke Tahap ${state.currentStep + 1}: ${state.labData.steps[state.currentStep].title}`, state.labId);
    updateLog(`▶ Tahap ${state.currentStep + 1} dimulai.`, 'info');
  }

  function goPrev() {
    if (state.currentStep === 0) return;
    state.currentStep--;
    state.benchItems = [];
    document.getElementById('bench-items').innerHTML = '';
    document.getElementById('drop-hint')?.classList.remove('hidden');
    renderStep(state.currentStep);
    updateProgress();
    saveProgress();
    updateLog(`◀ Kembali ke Tahap ${state.currentStep + 1}.`, 'info');
  }

  function resetLab() {
    if (!confirm('Reset praktikum ini? Progres tahap saat ini akan dihapus.')) return;
    state.completedSteps = [];
    state.currentStep    = 0;
    state.benchItems     = [];
    state.tasksDone      = {};
    state.elapsedSeconds = 0;
    state.practiceScore  = 0;
    state.errorCount     = 0;
    state.startedAt      = new Date().toISOString();

    document.getElementById('bench-items').innerHTML = '';
    document.getElementById('drop-hint')?.classList.remove('hidden');
    document.getElementById('lab-log').innerHTML = '';

    clearTimer();
    startTimer();
    renderStep(0);
    updateProgress();
    saveProgress();
    updateLog('🔄 Praktikum direset.', 'warning');
    App.showToast('Praktikum berhasil direset', 'info');
  }

  function finishLab() {
    clearTimer();

    // Calculate score (100 - 10*errors, min 50)
    const errorPenalty = state.errorCount * 10;
    state.practiceScore = Math.max(50, 100 - errorPenalty);

    Storage.logActivity('lab_complete', `Selesai praktikum: ${state.labData.name}`, state.labId);
    updateLog(`🏁 Praktikum selesai! Skor simulasi: ${state.practiceScore}`, 'success');

    saveProgress(true);

    App.showToast('Praktikum selesai! Memulai evaluasi kuis...', 'success', 2500);
    setTimeout(() => {
      Quiz.start(state.labId, state.practiceScore, state.elapsedSeconds);
    }, 1500);
  }

  /* ── Timer ──────────────────────────────────────────────── */
  function startTimer() {
    clearTimer();
    state.timerInterval = setInterval(() => {
      state.elapsedSeconds++;
      const m = String(Math.floor(state.elapsedSeconds / 60)).padStart(2, '0');
      const s = String(state.elapsedSeconds % 60).padStart(2, '0');
      const el = document.getElementById('lab-timer-display');
      if (el) el.textContent = `${m}:${s}`;
    }, 1000);
  }

  function clearTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  /* ── Log ────────────────────────────────────────────────── */
  function updateLog(message, type = 'info') {
    const log = document.getElementById('lab-log');
    if (!log) return;
    const entry = document.createElement('div');
    entry.className = `log-entry log-${type}`;
    const time = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    entry.textContent = `[${time}] ${message}`;
    log.insertBefore(entry, log.firstChild);
    // Keep max 30 entries
    while (log.children.length > 30) log.removeChild(log.lastChild);
  }

  /* ── Modals ─────────────────────────────────────────────── */
  function showErrorModal(scenario) {
    document.getElementById('modal-error-title').textContent   = scenario.errorTitle;
    document.getElementById('modal-error-message').textContent = scenario.errorMessage;
    document.getElementById('modal-error-reason').textContent  = scenario.reason;
    document.getElementById('modal-error-solution').textContent = scenario.solution;
    document.getElementById('modal-error').classList.add('active');
  }

  function openItemModal(item) {
    document.getElementById('modal-item-icon').textContent     = item.icon;
    document.getElementById('modal-item-name').textContent     = item.name;
    document.getElementById('modal-item-category').textContent = item.category;
    document.getElementById('modal-item-function').textContent = item.func;
    document.getElementById('modal-item-usage').textContent    = item.usage;

    const hazardWrap = document.getElementById('modal-item-hazard-wrap');
    const hazardText = document.getElementById('modal-item-hazard');
    if (item.hazard) {
      hazardWrap.style.display = '';
      hazardText.textContent = item.hazard;
    } else {
      hazardWrap.style.display = 'none';
    }

    document.getElementById('modal-item').classList.add('active');
  }

  /* ── Safety Modal ───────────────────────────────────────── */
  function showSafetyModal(onConfirm) {
    const labData   = state.labData;
    const briefing  = labData.safetyBriefing;
    const body      = document.getElementById('modal-safety-body');
    const confirmBtn = document.getElementById('modal-safety-confirm');

    body.innerHTML = `
      <div class="safety-warning-banner">
        <svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>
        <div>
          <strong>PENTING:</strong> Semua simulasi dalam Lab Maya bersifat VIRTUAL dan edukatif. Jangan mencoba prosedur ini di dunia nyata tanpa pengawasan guru yang berwenang.
        </div>
      </div>

      <h4 style="margin-bottom:.75rem;font-weight:700">APD yang Diperlukan</h4>
      <div class="safety-ppe-grid" id="ppe-grid">
        ${briefing.ppeRequired.map((ppe, i) => `
          <div class="ppe-item" data-ppe="${i}" onclick="Laboratory.togglePPE(this)">
            <div class="ppe-icon">${ppe.split(' ')[0]}</div>
            <span>${ppe.substring(ppe.indexOf(' ')+1)}</span>
            <div class="ppe-check"></div>
          </div>
        `).join('')}
      </div>

      <h4 style="margin:1rem 0 .5rem;font-weight:700">Peringatan Keselamatan</h4>
      <div style="display:flex;flex-direction:column;gap:.4rem">
        ${briefing.warnings.map(w => `
          <div style="display:flex;gap:.5rem;padding:.5rem .625rem;background:var(--clr-danger-lt);border-radius:var(--radius-sm);font-size:.875rem">
            <span>⚠️</span><span>${w}</span>
          </div>
        `).join('')}
      </div>

      <h4 style="margin:1rem 0 .5rem;font-weight:700">Aturan Laboratorium Virtual</h4>
      <div style="display:flex;flex-direction:column;gap:.4rem">
        ${briefing.rules.map(r => `
          <div style="display:flex;gap:.5rem;padding:.5rem .625rem;background:var(--clr-info-lt);border-radius:var(--radius-sm);font-size:.875rem">
            <span>✓</span><span>${r}</span>
          </div>
        `).join('')}
      </div>

      <p style="margin-top:1rem;font-size:.8125rem;color:var(--clr-text-3);text-align:center">
        Centang semua APD di atas untuk mengaktifkan tombol mulai.
      </p>
    `;

    confirmBtn.disabled = true;
    confirmBtn.onclick = () => {
      document.getElementById('modal-safety').classList.remove('active');
      onConfirm();
    };

    document.getElementById('modal-safety').classList.add('active');
  }

  function togglePPE(el) {
    el.classList.toggle('checked');
    const grid  = document.getElementById('ppe-grid');
    const total = grid.querySelectorAll('.ppe-item').length;
    const checked = grid.querySelectorAll('.ppe-item.checked').length;
    document.getElementById('modal-safety-confirm').disabled = checked < total;
  }

  /* ── Save ───────────────────────────────────────────────── */
  function saveProgress(completed = false) {
    Storage.saveLabProgress(state.labId, {
      currentStep:    state.currentStep,
      completedSteps: state.completedSteps,
      benchItems:     state.benchItems,
      tasksDone:      state.tasksDone,
      startedAt:      state.startedAt,
      elapsedSeconds: state.elapsedSeconds,
      practiceScore:  state.practiceScore,
      errorCount:     state.errorCount,
      completed,
    });
  }

  /* ── Back to Dashboard ──────────────────────────────────── */
  function backToDashboard() {
    clearTimer();
    saveProgress();
    App.showScreen('dashboard');
    Dashboard.navigateTo('dashboard');
    Dashboard.updateStats();
    Dashboard.renderLabCards('lab-cards-grid');
    Dashboard.renderActivity();
  }

  /* ── Entry Point ────────────────────────────────────────── */
  function startLab(labId) {
    // Show safety modal first
    const labData = SimulationData.getLab(labId);
    if (!labData) return;

    state.labData = labData;
    state.labId   = labId;

    App.showScreen('lab');
    Storage.logActivity('lab_start', `Memulai laboratorium: ${labData.name}`, labId);
    open(labId);
    showSafetyModal(() => {
      App.showToast('Selamat datang di laboratorium!', 'success', 2000);
    });
  }

  return {
    startLab,
    backToDashboard,
    togglePPE,
    updateLog,
    getState: () => state,
  };
})();
