/* ═══════════════════════════════════════════════════════════
   LAB MAYA — Auth Module
   ═══════════════════════════════════════════════════════════ */

const Auth = (() => {

  function validate(name, kelas, labId) {
    const errors = {};
    if (!name || name.trim().length < 3) {
      errors.name = 'Nama lengkap minimal 3 karakter.';
    } else if (name.trim().length > 60) {
      errors.name = 'Nama terlalu panjang (maks. 60 karakter).';
    }
    if (!kelas) {
      errors.kelas = 'Pilih kelas Anda.';
    }
    if (!labId) {
      errors.labId = 'Pilih laboratorium yang ingin dimasuki.';
    }
    return errors;
  }

  function login(name, kelas, labId) {
    const errors = validate(name, kelas, labId);
    if (Object.keys(errors).length > 0) return { success: false, errors };

    const user = {
      name: name.trim(),
      kelas,
      labId,
      loginAt: new Date().toISOString(),
    };

    Storage.saveUser(user);
    Storage.logActivity('login', `${user.name} masuk ke Lab Maya (${labId})`, labId);

    return { success: true, user };
  }

  function logout() {
    const user = Storage.getUser();
    if (user) Storage.logActivity('logout', `${user.name} keluar dari Lab Maya`);
    Storage.clearUser();
  }

  function isLoggedIn() {
    return !!Storage.getUser();
  }

  function getCurrentUser() {
    return Storage.getUser();
  }

  return { login, logout, isLoggedIn, getCurrentUser };
})();
