/* ═══════════════════════════════════════════════════════════
   LAB MAYA — Storage Module
   Handles all localStorage operations.
   Ready for future Google Sheets integration via Apps Script.
   ═══════════════════════════════════════════════════════════ */

const Storage = (() => {
  const KEYS = {
    USER:       'labmaya_user',
    PROGRESS:   'labmaya_progress',
    RESULTS:    'labmaya_results',
    ACTIVITY:   'labmaya_activity',
    QUIZ_STATE: 'labmaya_quiz_state',
    SESSION:    'labmaya_session',
  };

  // ── Helpers ──────────────────────────────────────────────
  function get(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  }

  function set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch { return false; }
  }

  function remove(key) {
    localStorage.removeItem(key);
  }

  // ── User Identity ─────────────────────────────────────────
  function saveUser(userData) {
    return set(KEYS.USER, { ...userData, savedAt: new Date().toISOString() });
  }

  function getUser() {
    return get(KEYS.USER);
  }

  function clearUser() {
    remove(KEYS.USER);
    remove(KEYS.SESSION);
  }

  // ── Progress ──────────────────────────────────────────────
  function getProgress() {
    return get(KEYS.PROGRESS) || {};
  }

  function saveLabProgress(labId, progressData) {
    const all = getProgress();
    all[labId] = { ...progressData, updatedAt: new Date().toISOString() };
    return set(KEYS.PROGRESS, all);
  }

  function getLabProgress(labId) {
    const all = getProgress();
    return all[labId] || { currentStep: 0, completedSteps: [], benchItems: [], startedAt: null, completed: false };
  }

  function clearLabProgress(labId) {
    const all = getProgress();
    delete all[labId];
    return set(KEYS.PROGRESS, all);
  }

  // ── Results ───────────────────────────────────────────────
  function getResults() {
    return get(KEYS.RESULTS) || [];
  }

  function saveResult(resultData) {
    const all = getResults();
    const result = {
      id: Date.now(),
      ...resultData,
      savedAt: new Date().toISOString(),
    };
    all.unshift(result); // newest first
    set(KEYS.RESULTS, all);
    return result;
  }

  function getResultByLab(labId) {
    return getResults().filter(r => r.labId === labId);
  }

  // ── Activity Log ──────────────────────────────────────────
  function getActivity() {
    return get(KEYS.ACTIVITY) || [];
  }

  function logActivity(type, message, labId = null) {
    const all = getActivity();
    all.unshift({
      id: Date.now(),
      type,   // 'login' | 'lab_start' | 'lab_step' | 'lab_complete' | 'quiz_complete' | 'logout'
      message,
      labId,
      timestamp: new Date().toISOString(),
    });
    // Keep only latest 100 entries
    if (all.length > 100) all.splice(100);
    set(KEYS.ACTIVITY, all);
  }

  // ── Quiz State (temporary, in-session) ───────────────────
  function saveQuizState(state) {
    return set(KEYS.QUIZ_STATE, state);
  }

  function getQuizState() {
    return get(KEYS.QUIZ_STATE);
  }

  function clearQuizState() {
    remove(KEYS.QUIZ_STATE);
  }

  // ── Export CSV ────────────────────────────────────────────
  function exportResultsCSV() {
    const user    = getUser();
    const results = getResults();

    if (!results.length) {
      return { success: false, message: 'Belum ada data untuk diekspor.' };
    }

    const headers = [
      'No', 'Tanggal', 'Nama Siswa', 'Kelas', 'Laboratorium',
      'Skor Simulasi', 'Nilai Kuis', 'Nilai Akhir', 'Predikat', 'Durasi (menit)'
    ];

    const rows = results.map((r, i) => [
      i + 1,
      new Date(r.savedAt).toLocaleString('id-ID'),
      user?.name || '-',
      user?.kelas || '-',
      r.labName || r.labId,
      r.practiceScore ?? '-',
      r.quizScore ?? '-',
      r.finalGrade ?? '-',
      r.predikat || '-',
      r.duration ? Math.round(r.duration / 60) : '-',
    ]);

    const csv = [headers, ...rows]
      .map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = `labmaya-hasil-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);

    return { success: true };
  }

  // ── Clear All (logout) ────────────────────────────────────
  function clearAll() {
    Object.values(KEYS).forEach(remove);
  }

  // ── Google Sheets Hook (future integration) ───────────────
  // To activate: set SHEETS_URL to your deployed Apps Script URL.
  // This function sends data but does NOT fake success if URL is empty.
  async function syncToSheets(payload) {
    const SHEETS_URL = ''; // TODO: Paste your Google Apps Script deployment URL here
    if (!SHEETS_URL) return { synced: false, reason: 'Google Sheets URL not configured.' };

    try {
      const res = await fetch(SHEETS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      return { synced: true, data };
    } catch (err) {
      return { synced: false, reason: err.message };
    }
  }

  // ── Public API ────────────────────────────────────────────
  return {
    saveUser, getUser, clearUser,
    getProgress, saveLabProgress, getLabProgress, clearLabProgress,
    getResults, saveResult, getResultByLab,
    logActivity, getActivity,
    saveQuizState, getQuizState, clearQuizState,
    exportResultsCSV,
    syncToSheets,
    clearAll,
    KEYS,
  };
})();
