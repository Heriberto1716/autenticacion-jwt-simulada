/**
 * auth.js
 * Manejo de autenticación local (simulación).
 *
 * Estructura:
 * - useAuth: módulo con los métodos públicos para login/logout y verificación.
 *
 * En entornos reales, reemplazar la "base de datos" local por llamadas a la API.
 */

// IIFE que encapsula el estado de autenticación
const useAuth = (() => {
  const TOKEN_KEY = "fake_jwt_token";
  const EXP_KEY = "token_expiration";

  // Lista de usuarios para pruebas locales
  const USERS = [
    { username: "admin", password: "1234", name: "Administrador", role: "Administrador" },
    { username: "juan", password: "juan123", name: "Juan Pérez", role: "Editor" },
    { username: "maria", password: "maria123", name: "María López", role: "Analista" },
    { username: "invitado", password: "guest", name: "Invitado", role: "Invitado" }
  ];

  /**
   * Genera un token simulado y guarda sesión en localStorage.
   * @param {string} username
   * @param {string} password
   */
  const login = (username, password) => {
    const user = USERS.find(u => u.username === username && u.password === password);

    if (!user) {
      const err = document.getElementById('errorMsg');
      if (err) {
        err.textContent = 'Usuario o contraseña incorrectos';
        err.classList.remove('hidden');
      }
      return;
    }

    // Token básico: codificamos usuario + timestamp
    const token = btoa(`${user.username}:${Date.now()}`);

    // Configuración de expiración: 2 minutos
    const expiresAt = Date.now() + (2 * 60 * 1000);

    // Persistimos la sesión
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(EXP_KEY, expiresAt.toString());
    localStorage.setItem('user', JSON.stringify({
      username: user.username,
      name: user.name,
      role: user.role
    }));

    // Redirección al panel principal
    window.location.href = 'dashboard.html';
  };

  /**
   * Finaliza la sesión actual y limpia almacenamiento.
   */
  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(EXP_KEY);
    localStorage.removeItem('user');
    // Redirigimos al login
    window.location.href = 'index.html';
  };

  /**
   * Verifica si existe un token válido en localStorage.
   * @returns {boolean}
   */
  const isAuthenticated = () => {
    const token = localStorage.getItem(TOKEN_KEY);
    const exp = localStorage.getItem(EXP_KEY);

    if (!token || !exp) return false;
    if (Date.now() > Number(exp)) {
      // Si expiró, se limpia la sesión por seguridad
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(EXP_KEY);
      localStorage.removeItem('user');
      return false;
    }
    return true;
  };

  /**
   * Obtiene la información del usuario guardada en sesión.
   * @returns {Object|null}
   */
  const getUser = () => {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  };

  // API pública del módulo
  return {
    login,
    logout,
    isAuthenticated,
    getUser
  };
})();

// Inicialización del formulario de login (solo en index.html)
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  if (!form) return;

  form.addEventListener('submit', (evt) => {
    evt.preventDefault();
    const username = (document.getElementById('username') || {}).value || '';
    const password = (document.getElementById('password') || {}).value || '';
    if (!username.trim() || !password.trim()) {
      alert('Completa ambos campos antes de continuar.');
      return;
    }
    useAuth.login(username.trim(), password.trim());
  });
});
