/* ═══════════════════════════════════════════════════════════
   LAB MAYA — App Entry Point
   Coordinates all modules and handles global events.
   ═══════════════════════════════════════════════════════════ */

const App = (() => {

  /* ── Screen Management ──────────────────────────────────── */
  const SCREENS = ['login', 'dashboard', 'lab', 'quiz', 'results'];

  function showScreen(name) {
    SCREENS.forEach(s => {
      const el = document.getElementById('screen-' + s);
      if (!el) return;
      if (s === name) {
        el.classList.add('active');
        el.style.display = '';
      } else {
        el.classList.remove('active');
        el.style.display = 'none';
      }
    });

    // Special layout for dashboard (flex row)
    const dash = document.getElementById('screen-dashboard');
    if (name === 'dashboard') {
      dash.style.display = 'flex';
    }
    // Lab screen (flex column)
    const lab = document.getElementById('screen-lab');
    if (name === 'lab') {
      lab.style.display = 'flex';
    }
  }

  /* ── Toast ──────────────────────────────────────────────── */
  function showToast(message, type = 'info', duration = 3500) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const icons = {
      success: `<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l3-3z" clip-rule="evenodd"/></svg>`,
      error:   `<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>`,
      warning: `<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>`,
      info:    `<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/></svg>`,
    };

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `${icons[type] || icons.info}<span>${message}</span>`;

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('toast-out');
      toast.addEventListener('animationend', () => toast.remove(), { once: true });
    }, duration);
  }

  /* ── Login ──────────────────────────────────────────────── */
  function setupLogin() {
    const form    = document.getElementById('login-form');
    const btn     = document.getElementById('btn-login');

    form?.addEventListener('submit', e => {
      e.preventDefault();

      const name  = document.getElementById('input-name').value.trim();
      const kelas = document.getElementById('input-class').value;
      const labId = document.getElementById('input-lab').value;

      // Clear previous errors
      clearFormErrors();

      const result = Auth.login(name, kelas, labId);

      if (!result.success) {
        // Show errors
        if (result.errors.name) {
          showFieldError('input-name', 'err-name', result.errors.name);
        }
        if (result.errors.kelas) {
          showFieldError('input-class', 'err-class', result.errors.kelas);
        }
        if (result.errors.labId) {
          showFieldError('input-lab', 'err-lab', result.errors.labId);
        }
        return;
      }

      // Success animation
      btn.classList.add('loading');
      btn.querySelector('.btn-text').textContent = 'Memasuki Laboratorium';

      setTimeout(() => {
        btn.classList.remove('loading');
        btn.querySelector('.btn-text').textContent = 'Masuk Laboratorium';

        enterDashboard(result.user);
        showToast(`Selamat datang, ${result.user.name}! 👋`, 'success');
      }, 1200);
    });

    // Real-time validation
    document.getElementById('input-name')?.addEventListener('input', () => {
      clearFieldError('input-name', 'err-name');
    });
    document.getElementById('input-class')?.addEventListener('change', () => {
      clearFieldError('input-class', 'err-class');
    });
    document.getElementById('input-lab')?.addEventListener('change', () => {
      clearFieldError('input-lab', 'err-lab');
    });
  }

  function showFieldError(inputId, errId, message) {
    const input = document.getElementById(inputId);
    const err   = document.getElementById(errId);
    if (input) input.closest('.form-group')?.classList.add('error');
    if (err) err.textContent = message;
  }

  function clearFieldError(inputId, errId) {
    const input = document.getElementById(inputId);
    const err   = document.getElementById(errId);
    if (input) input.closest('.form-group')?.classList.remove('error');
    if (err) err.textContent = '';
  }

  function clearFormErrors() {
    document.querySelectorAll('.form-group').forEach(g => g.classList.remove('error'));
    document.querySelectorAll('.form-error').forEach(e => e.textContent = '');
  }

  /* ── Dashboard Entry ────────────────────────────────────── */
  function enterDashboard(user) {
    showScreen('dashboard');
    Dashboard.init();

    // Auto-select the lab the user chose at login
    if (user.labId) {
      // Highlight the selected lab
    }
  }

  /* ── Lab Entry (from Dashboard) ─────────────────────────── */
  function setupLabButtons() {
    document.addEventListener('click', e => {
      const btn = e.target.closest('.btn-start-lab');
      if (btn) {
        const labId = btn.dataset.labid;
        Laboratory.startLab(labId);
      }
    });
  }

  /* ── Back Button (Lab → Dashboard) ─────────────────────── */
  function setupLabBack() {
    document.getElementById('lab-back-btn')?.addEventListener('click', () => {
      if (confirm('Kembali ke dashboard? Progres Anda akan tersimpan.')) {
        Laboratory.backToDashboard();
      }
    });
  }

  /* ── Modal Close Buttons ────────────────────────────────── */
  function setupModals() {
    // Safety modal
    document.getElementById('modal-safety-close')?.addEventListener('click', () => {
      document.getElementById('modal-safety').classList.remove('active');
    });
    document.getElementById('modal-safety-cancel')?.addEventListener('click', () => {
      document.getElementById('modal-safety').classList.remove('active');
    });

    // Item info modal
    document.getElementById('modal-item-close')?.addEventListener('click', () => {
      document.getElementById('modal-item').classList.remove('active');
    });

    // Error modal
    document.getElementById('modal-error-close')?.addEventListener('click', () => {
      document.getElementById('modal-error').classList.remove('active');
    });
    document.getElementById('modal-error-ok')?.addEventListener('click', () => {
      document.getElementById('modal-error').classList.remove('active');
    });

    // Review modal
    document.getElementById('modal-review-close')?.addEventListener('click', () => {
      document.getElementById('modal-review').classList.remove('active');
    });
    document.getElementById('modal-review-close-btn')?.addEventListener('click', () => {
      document.getElementById('modal-review').classList.remove('active');
    });

    // Click outside to close
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', e => {
        if (e.target === overlay) overlay.classList.remove('active');
      });
    });

    // Escape key
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.active').forEach(m => {
          // Don't close safety modal via escape if not confirmed
          if (m.id !== 'modal-safety') m.classList.remove('active');
        });
      }
    });
  }

  /* ── Logout ─────────────────────────────────────────────── */
  function setupLogout() {
    document.getElementById('btn-logout')?.addEventListener('click', () => {
      if (confirm('Yakin ingin keluar? Progres Anda sudah tersimpan.')) {
        Auth.logout();
        showScreen('login');
        // Reset form
        document.getElementById('login-form')?.reset();
        showToast('Anda telah keluar dari Lab Maya.', 'info');
      }
    });
  }

  /* ── CSV Export ──────────────────────────────────────────── */
  function setupExport() {
    document.getElementById('btn-export-csv')?.addEventListener('click', () => {
      const result = Storage.exportResultsCSV();
      if (result.success) {
        showToast('File CSV berhasil diunduh!', 'success');
      } else {
        showToast(result.message, 'warning');
      }
    });
  }

  /* ── Init ───────────────────────────────────────────────── */
  function init() {
    // Start on login if not logged in, else go to dashboard
    if (Auth.isLoggedIn()) {
      const user = Auth.getCurrentUser();
      showScreen('dashboard');
      Dashboard.init();
      showToast(`Selamat datang kembali, ${user.name}!`, 'info');
    } else {
      showScreen('login');
    }

    setupLogin();
    setupLabButtons();
    setupLabBack();
    setupModals();
    setupLogout();
    setupExport();
    Quiz.init();
  }

  return { init, showScreen, showToast };
})();

/* ── Bootstrap ─────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
