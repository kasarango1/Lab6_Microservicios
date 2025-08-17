window.Auth = {
  save({token, username}) {
    localStorage.setItem('token', token);
    localStorage.setItem('username', username || '');
    const payload = window.decodeJwt(token) || {};
    localStorage.setItem('userId', payload.userId || '');
  },
  clear() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('userId');
  },
  token() { return localStorage.getItem('token') || ''; },
  username() { return localStorage.getItem('username') || ''; },
  userId() { return localStorage.getItem('userId') || ''; },
  isLogged() { return !!localStorage.getItem('token'); },
  requireLoginOrRedirect() {
    if (!this.isLogged()) {
      const here = location.pathname.replace(/\\/g,'/');
      const next = encodeURIComponent(here);
      location.href = `../auth/index.html?next=${next}`;
    }
  }
};

