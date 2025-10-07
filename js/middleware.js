/**
 * middleware.js
 * Protección de rutas y renderizado básico de la cabecera con información del usuario.
 *
 * Uso: incluir este script en páginas que requieren autenticación (dashboard, admin, etc.)
 */

document.addEventListener('DOMContentLoaded', () => {
  // Si la página no requiere autenticación no hacemos nada adicional
  // (se asume que este archivo solo se carga en páginas protegidas)
  if (typeof useAuth === 'undefined') {
    console.error('useAuth no está disponible. Asegúrate de incluir js/auth.js antes de middleware.js');
    return;
  }

  // Si no está autenticado, redirigimos al login
  if (!useAuth.isAuthenticated()) {
    window.location.href = 'index.html';
    return;
  }

  // Si está autenticado, cargamos datos del usuario en la UI
  const user = useAuth.getUser();
  const userInfo = document.getElementById('userInfo');
  const badgeRole = document.getElementById('badgeRole');

  if (userInfo && user) {
    userInfo.textContent = `${user.name} (${user.username})`;
  }
  if (badgeRole && user) {
    badgeRole.textContent = user.role;
  }

  // Enlazamos el botón de cierre de sesión si existe
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => useAuth.logout());
  }

  // Control de acceso por rol para páginas específicas
  // Ejemplo: admin.html solo accesible por role === 'Administrador'
  if (window.location.pathname.endsWith('admin.html')) {
    if (!user || user.role !== 'Administrador') {
      // Redirigimos si el rol no es el adecuado
      window.location.href = 'dashboard.html';
      return;
    }
    // Renderizamos contenido administrativo
    const adminContent = document.getElementById('adminContent');
    if (adminContent) {
      adminContent.innerHTML = `
        <p class="text-sm text-gray-700">Acceso concedido. Aquí podrías agregar controles administrativos.</p>
        <ul class="mt-3 text-sm list-disc list-inside">
          <li>Gestión de usuarios</li>
          <li>Revisión de logs</li>
          <li>Configuración del sistema</li>
        </ul>
      `;
    }
  }

  // Render de contenido general para dashboard
  if (window.location.pathname.endsWith('dashboard.html')) {
    const content = document.getElementById('contentArea');
    if (content) {
      content.innerHTML = `
        <p class="text-sm text-gray-700">Hola, <strong>${user.name}</strong>. Tu rol actual es <strong>${user.role}</strong>.</p>
        <p class="mt-3 text-sm text-gray-600">Puedes cerrar sesión con el botón en la cabecera.</p>
      `;
    }
  }
});
