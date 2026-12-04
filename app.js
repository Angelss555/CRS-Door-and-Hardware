const icons = {
  grid: 'layout-dashboard', box: 'package', layers: 'layers-3', file: 'file-text', quote: 'file-pen-line', truck: 'truck', users: 'users', chart: 'chart-no-axes-combined', cube: 'box', scan: 'scan-line', spark: 'sparkles', more: 'ellipsis', chevron: 'chevron-right', bell: 'bell', help: 'circle-help', menu: 'menu', plus: 'plus', trendup: 'trending-up', alert: 'triangle-alert', cart: 'shopping-cart', clock: 'clock-3', arrow: 'arrow-right', arrowleft: 'arrow-left', arrowdown: 'arrow-down-left', arrowup: 'arrow-up-right', arrowupdown: 'arrow-up-down', edit: 'pen-line', chevrondown: 'chevron-down', download: 'download', check: 'check', alertoct: 'octagon-alert', search: 'search', filter: 'list-filter', sliders: 'sliders-horizontal', sort: 'arrow-up-down', chevronleft: 'chevron-left', chevronright: 'chevron-right', save: 'save', rotate: 'rotate-ccw', image: 'image', minus: 'minus', info: 'info', close: 'x'
};

const inventory = [
  ['brass', 'Cerradura multipunto Nova 3P', 'CER-MP-001', 'Cerraduras', '2', 'Crítico', 'Hace 12 min', 'out'],
  ['gray', 'Bisagra 4″ acero inoxidable', 'BIS-AC-004', 'Bisagras', '4', 'Bajo', 'Hace 18 min', 'low'],
  ['black', 'Manilla recta negro mate', 'MAN-NE-022', 'Manillas', '5', 'Bajo', 'Ayer, 4:20 p. m.', 'low'],
  ['wood', 'Puerta sólida roble 90×210', 'PUE-RB-090', 'Puertas', '18', 'Óptimo', 'Ayer, 11:03 a. m.', 'optimal'],
  ['blue-gray', 'Cierrapuertas hidráulico TS68', 'CIE-HD-068', 'Cierrapuertas', '37', 'Óptimo', '02 dic., 3:18 p. m.', 'optimal'],
  ['gold', 'Mirilla angular 200° latón', 'MIR-LT-200', 'Accesorios', '0', 'Agotado', '01 dic., 9:43 a. m.', 'out']
];
const products = [
  ['wood', 'Puerta sólida roble', 'PUE-RB-090', '₡175,000', '18 unidades'],
  ['brass', 'Cerradura Nova multipunto', 'CER-MP-001', '₡42,800', '2 unidades'],
  ['black', 'Manilla Verona negra', 'MAN-NE-022', '₡18,400', '5 unidades'],
  ['gray', 'Bisagra acero 4 pulgadas', 'BIS-AC-004', '₡4,200', '4 unidades'],
  ['blue-gray', 'Cierrapuertas hidráulico', 'CIE-HD-068', '₡36,200', '37 unidades'],
  ['gold', 'Mirilla angular dorada', 'MIR-LT-200', '₡6,500', '0 unidades'],
  ['brass', 'Cerrojo tubular latón', 'CER-TB-112', '₡14,900', '21 unidades'],
  ['black', 'Tope magnético negro', 'TOP-MG-007', '₡3,950', '42 unidades']
];

let activeManagementModule = 'clients';
let activeRole = 'admin';
let activeUserId = 'donovan';
let isSignedOut = false;
const demoUsers = [
  { id: 'donovan', initials: 'DA', name: 'Donovan Aguilar Cárdenas', firstName: 'Donovan', role: 'Administrador', roleKey: 'admin' },
  { id: 'ana', initials: 'JC', name: 'James Campos Cepeda', firstName: 'James', role: 'Encargado de inventario', roleKey: 'inventory' },
  { id: 'jose', initials: 'JM', name: 'José Mora Rodríguez', firstName: 'José', role: 'Vendedor', roleKey: 'seller' },
  { id: 'carlos', initials: 'EV', name: 'Esteban Dido Vargas', firstName: 'Esteban', role: 'Encargado de compras', roleKey: 'purchasing' }
];
const roleProfiles = {
  admin: {
    name: 'Administrador', icon: 'shield-check', access: 'ACCESO TOTAL', copy: 'Acceso completo para supervisar las operaciones y la configuración.',
    visible: ['Todos los módulos operativos y comerciales', 'Gestión de usuarios y roles', 'Bitácora de auditoría y anulaciones', 'Reportes consolidados y precios especiales'],
    restricted: ['No hay restricciones de interfaz para este perfil']
  },
  inventory: {
    name: 'Encargado de inventario', icon: 'warehouse', access: 'ACCESO OPERATIVO', copy: 'Acceso al catálogo, bodega, trazabilidad y alertas de existencias.',
    visible: ['Productos, categorías y operaciones de inventario', 'Entradas, salidas y Kardex por producto', 'Alertas inteligentes y consulta QR', 'Consulta de existencias en tiempo real'],
    restricted: ['Usuarios, auditoría y configuración de roles', 'Precios de venta, compras comerciales y reportes globales', 'Ventas, pedidos y anulaciones críticas']
  },
  seller: {
    name: 'Vendedor', icon: 'badge-dollar-sign', access: 'ACCESO COMERCIAL', copy: 'Acceso para atender clientes, cotizar proyectos y gestionar ventas.',
    visible: ['Clientes, cotizaciones, pedidos y punto de venta', 'Consulta de existencias y precios', 'Cotizador visual 3D y reconocimiento visual', 'Consulta QR para verificar productos'],
    restricted: ['Ajustes, entradas y salidas manuales de inventario', 'Anulación de ventas o pedidos sin autorización', 'Usuarios, auditoría y configuración de precios']
  },
  purchasing: {
    name: 'Encargado de compras', icon: 'shopping-cart', access: 'ACCESO DE ABASTECIMIENTO', copy: 'Acceso para trabajar con proveedores, compras y alertas de stock.',
    visible: ['Proveedores y registro de compras', 'Consulta de inventario y alertas críticas', 'Planificación de pedidos de abastecimiento'],
    restricted: ['Ventas, cotizaciones y pedidos de clientes', 'Usuarios, roles y anulaciones de transacciones', 'Modificar inventario o realizar ajustes manuales']
  }
};
const managementModules = {
  clients: {
    title: 'Clientes', icon: 'users-round', eyebrow: 'GESTIÓN COMERCIAL', description: 'Consulta, busca y actualiza la información comercial de tus clientes.', action: 'Registrar cliente', recordName: 'cliente', headers: ['CLIENTE', 'CONTACTO', 'CONDICIÓN', 'ESTADO', 'ÚLTIMA ACTIVIDAD'],
    stats: [['Clientes registrados', '438', 'users-round'], ['Clientes activos', '423', 'circle-check'], ['Con crédito vigente', '118', 'badge-dollar-sign']],
    rows: [
      ['Inversiones Horizonte S.A.', 'CLI-0438', 'Andrea Jiménez · +506 8804 2218', 'Crédito a 30 días', 'Activo', 'optimal', 'Hoy, 9:24 a. m.'],
      ['Constructora Aluna', 'CLI-0416', 'José Mora · +506 8621 0945', 'Crédito a 15 días', 'Activo', 'optimal', 'Ayer, 4:18 p. m.'],
      ['Residencial Verdes', 'CLI-0398', 'Laura Chacón · +506 8350 0921', 'Contado', 'Activo', 'optimal', '02 dic., 10:05 a. m.'],
      ['Arquitectura Norte', 'CLI-0371', 'Carlos Rojas · +506 7022 1456', 'Crédito a 30 días', 'Pendiente', 'low', '29 nov., 2:42 p. m.']
    ]
  },
  suppliers: {
    title: 'Proveedores', icon: 'truck', eyebrow: 'GESTIÓN DE COMPRAS', description: 'Administra proveedores, condiciones de compra y datos de contacto.', action: 'Agregar proveedor', recordName: 'proveedor', headers: ['PROVEEDOR', 'CONTACTO', 'CONDICIÓN DE PAGO', 'ESTADO', 'ÚLTIMA COMPRA'],
    stats: [['Proveedores registrados', '32', 'truck'], ['Proveedores activos', '29', 'circle-check'], ['Por evaluar', '3', 'clipboard-check']],
    rows: [
      ['Distribuidora ProHogar', 'PRO-0032', 'Daniel Vargas · +506 8440 4820', 'Crédito a 30 días', 'Activo', 'optimal', 'Hoy, 8:30 a. m.'],
      ['Herrajes del Valle', 'PRO-0028', 'Sofía Pérez · +506 8920 6143', 'Crédito a 15 días', 'Activo', 'optimal', 'Ayer, 11:45 a. m.'],
      ['Importadora Nova', 'PRO-0019', 'Marco Solano · +506 7014 3360', 'Transferencia anticipada', 'Activo', 'optimal', '30 nov., 3:12 p. m.'],
      ['Acero & Diseño', 'PRO-0011', 'Natalia Castro · +506 8680 7821', 'En revisión', 'Pendiente', 'low', '25 nov., 9:30 a. m.']
    ]
  },
  categories: {
    title: 'Categorías', icon: 'tags', eyebrow: 'ORGANIZACIÓN DEL CATÁLOGO', description: 'Estructura y clasifica los productos disponibles en el catálogo.', action: 'Nueva categoría', recordName: 'categoría', headers: ['CATEGORÍA', 'CÓDIGO', 'DESCRIPCIÓN', 'ESTADO', 'PRODUCTOS'],
    stats: [['Categorías creadas', '18', 'tags'], ['Categorías activas', '16', 'circle-check'], ['Productos sin categoría', '0', 'package-check']],
    rows: [
      ['Cerraduras', 'CAT-001', 'Cerraduras de seguridad, digitales y multipunto', 'Activa', 'Activo', 'optimal', '46 productos'],
      ['Manillas y tiradores', 'CAT-004', 'Manillas para puertas interiores y exteriores', 'Activa', 'Activo', 'optimal', '38 productos'],
      ['Bisagras', 'CAT-006', 'Bisagras de acero, latón y cierre suave', 'Activa', 'Activo', 'optimal', '31 productos'],
      ['Accesorios de montaje', 'CAT-010', 'Topes, mirillas, tornillería y complementos', 'En revisión', 'Pendiente', 'low', '22 productos']
    ]
  },
  users: {
    title: 'Usuarios y roles', icon: 'user-cog', eyebrow: 'ACCESO Y SEGURIDAD', description: 'Controla las cuentas del equipo y sus permisos dentro del sistema.', action: 'Invitar usuario', recordName: 'usuario', headers: ['USUARIO', 'CORREO', 'ROL', 'ESTADO', 'ÚLTIMO ACCESO'],
    stats: [['Usuarios registrados', '12', 'users-round'], ['Sesiones activas', '5', 'radio'], ['Roles configurados', '4', 'shield-check']],
    rows: [
      ['Donovan Aguilar Cárdenas', 'USR-001', 'donovan.aguilar@crs.co.cr', 'Administrador', 'Activo', 'optimal', 'Ahora mismo'],
      ['Ana Soto Jiménez', 'USR-004', 'ana.soto@crs.co.cr', 'Inventario', 'Activo', 'optimal', 'Hoy, 9:12 a. m.'],
      ['José Mora Rodríguez', 'USR-006', 'jose.mora@crs.co.cr', 'Vendedor', 'Activo', 'optimal', 'Hoy, 8:47 a. m.'],
      ['Carlos Rojas Vega', 'USR-009', 'carlos.rojas@crs.co.cr', 'Compras', 'Inactivo', 'out', '21 nov., 4:20 p. m.']
    ]
  }
};

function renderTable(items) {
  document.querySelector('#inventory-table').innerHTML = items.map(([color, name, sku, category, qty, state, updated, status]) => `
    <tr>
      <td><div class="product-cell"><span class="product-thumb ${color}"></span><span><strong>${name}</strong><small>${sku}</small></span></div></td>
      <td>${sku}</td><td>${category}</td><td><span class="stock-count ${status === 'low' ? 'low' : status === 'out' ? 'empty' : ''}">${qty} uds.</span></td>
      <td><span class="badge ${status}">${state}</span></td><td>${updated}</td><td><button class="row-action" aria-label="Más acciones"><i data-icon="more"></i></button></td>
    </tr>`).join('');
}

function renderProducts() {
  document.querySelector('#product-grid').innerHTML = products.map(([color, name, sku, price, stock]) => `
    <article class="product-card"><div class="product-visual"><span class="product-thumb ${color}"></span></div><div class="card-body"><h3>${name}</h3><p>${sku}</p><footer><strong>${price}</strong><span>${stock}</span></footer></div></article>`).join('');
}

function renderManagementDetail(moduleKey, query = '') {
  activeManagementModule = moduleKey;
  const config = managementModules[moduleKey];
  if (!config) return;
  const normalizedQuery = query.trim().toLocaleLowerCase('es');
  const rows = config.rows.filter((row) => row.join(' ').toLocaleLowerCase('es').includes(normalizedQuery));

  document.getElementById('management-detail-eyebrow').textContent = config.eyebrow;
  document.getElementById('management-detail-title').textContent = config.title;
  document.getElementById('management-detail-description').textContent = config.description;
  document.getElementById('management-detail-action').innerHTML = `<i data-icon="plus"></i>${config.action}`;
  document.getElementById('management-detail-search').placeholder = `Buscar ${config.recordName}`;
  document.getElementById('management-detail-stats').innerHTML = config.stats.map(([label, value, icon]) => `
    <article><span class="detail-stat-icon"><i data-icon="${icon}"></i></span><p><span>${label}</span><strong>${value}</strong></p></article>`).join('');
  document.getElementById('management-detail-head').innerHTML = `<tr>${config.headers.map((header) => `<th>${header}</th>`).join('')}<th></th></tr>`;
  document.getElementById('management-detail-body').innerHTML = rows.map(([name, code, contact, condition, state, stateClass, lastActivity]) => `
    <tr><td><div class="management-record"><span class="management-record-icon"><i data-icon="${config.icon}"></i></span><span><strong>${name}</strong><small>${code}</small></span></div></td><td>${contact}</td><td>${condition}</td><td><span class="badge ${stateClass}">${state}</span></td><td>${lastActivity}</td><td><button class="row-action" aria-label="Más acciones"><i data-icon="more"></i></button></td></tr>`).join('');
  document.getElementById('management-detail-count').innerHTML = `Mostrando <b>${rows.length}</b> de <b>${config.rows.length}</b> registros`;
  hydrateIcons();
}

function applyRole(roleKey) {
  const profile = roleProfiles[roleKey];
  if (!profile) return;
  activeRole = roleKey;
  document.body.dataset.role = roleKey;
  document.querySelectorAll('[data-roles]').forEach((item) => {
    item.classList.toggle('role-hidden', !item.dataset.roles.split(',').includes(roleKey));
  });
  document.querySelectorAll('[data-action-roles]').forEach((item) => {
    item.classList.toggle('role-hidden', !item.dataset.actionRoles.split(',').includes(roleKey));
  });
  document.querySelectorAll('.role-card[data-role]').forEach((card) => card.classList.toggle('selected', card.dataset.role === roleKey));
  document.getElementById('role-active-icon').innerHTML = `<i data-icon="${profile.icon}"></i>`;
  document.getElementById('role-active-name').textContent = profile.name;
  document.getElementById('role-active-copy').textContent = profile.copy;
  document.getElementById('role-permission-title').textContent = `Permisos: ${profile.name}`;
  document.getElementById('role-permission-copy').textContent = 'Módulos y acciones habilitados en esta vista.';
  document.getElementById('role-access-pill').textContent = profile.access;
  document.getElementById('role-visible-list').innerHTML = profile.visible.map((item) => `<li>${item}</li>`).join('');
  document.getElementById('role-restricted-list').innerHTML = profile.restricted.map((item) => `<li>${item}</li>`).join('');
  hydrateIcons();
}

function hydrateIcons() {
  document.querySelectorAll('[data-icon]').forEach((node) => {
    const name = icons[node.dataset.icon] || node.dataset.icon;
    node.setAttribute('data-lucide', name);
  });
  if (window.lucide) window.lucide.createIcons();
}

function renderAccountUsers() {
  const userList = document.getElementById('account-user-list');
  userList.innerHTML = demoUsers.map((user) => `
    <button class="account-user-option${user.id === activeUserId ? ' selected' : ''}" data-user-id="${user.id}" aria-pressed="${user.id === activeUserId}">
      <span class="avatar">${user.initials}</span><span><strong>${user.name}</strong><small>${user.role}</small></span><i data-icon="check"></i>
    </button>`).join('');
  hydrateIcons();
}

function updateActiveUser(userId) {
  const user = demoUsers.find((item) => item.id === userId);
  if (!user) return;
  activeUserId = user.id;
  ['account-avatar', 'account-menu-avatar'].forEach((id) => { document.getElementById(id).textContent = user.initials; });
  ['account-name', 'account-menu-name'].forEach((id) => { document.getElementById(id).textContent = user.name; });
  ['account-role', 'account-menu-role'].forEach((id) => { document.getElementById(id).textContent = user.role; });
  document.getElementById('dashboard-user-name').textContent = user.firstName;
  applyRole(user.roleKey);
  switchView('dashboard');
  renderAccountUsers();
}

function setAccountMenu(open) {
  const accountArea = document.querySelector('.account-area');
  document.getElementById('account-trigger').setAttribute('aria-expanded', String(open));
  document.getElementById('account-menu').setAttribute('aria-hidden', String(!open));
  accountArea.classList.toggle('open', open);
}

function setAccountModal(open, signedOut = false) {
  const modal = document.getElementById('account-modal');
  isSignedOut = open && signedOut;
  document.body.classList.toggle('session-closed', isSignedOut);
  modal.classList.toggle('show', open);
  modal.setAttribute('aria-hidden', String(!open));
  document.getElementById('account-modal-kicker').textContent = signedOut ? 'SESIÓN CERRADA' : 'CRS OPERATIONS';
  document.getElementById('account-modal-title').textContent = signedOut ? 'Selecciona una cuenta' : 'Cambiar usuario';
  document.getElementById('account-modal-copy').textContent = signedOut
    ? 'Elige un perfil de demostración para volver a la aplicación.'
    : 'Selecciona un perfil de demostración para continuar.';
  renderAccountUsers();
}

function switchView(viewId) {
  const view = document.getElementById(viewId);
  if (!view) return;
  document.querySelectorAll('.view').forEach((item) => item.classList.toggle('active', item === view));
  const isManagementDetail = viewId === 'management-detail';
  document.querySelectorAll('[data-view]').forEach((item) => item.classList.toggle('active', item.dataset.view === viewId || (isManagementDetail && item.dataset.view === 'management')));
  document.getElementById('crumb-current').textContent = isManagementDetail ? managementModules[activeManagementModule].title : (document.querySelector(`[data-view="${viewId}"]`)?.textContent.trim().replace(/\d+|NUEVO/g, '').trim() || 'Vista general');
  document.getElementById('sidebar').classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', () => {
  renderTable(inventory);
  renderProducts();
  renderManagementDetail(activeManagementModule);
  hydrateIcons();
  applyRole(activeRole);
  renderAccountUsers();

  const accountModal = document.getElementById('account-modal');
  document.getElementById('account-trigger').addEventListener('click', () => {
    setAccountMenu(document.getElementById('account-trigger').getAttribute('aria-expanded') !== 'true');
  });
  document.getElementById('switch-user').addEventListener('click', () => {
    setAccountMenu(false);
    setAccountModal(true);
  });
  document.getElementById('sign-out').addEventListener('click', () => {
    setAccountMenu(false);
    setAccountModal(true, true);
  });
  document.querySelector('.account-modal-close').addEventListener('click', () => setAccountModal(false));
  accountModal.addEventListener('click', (event) => { if (event.target === accountModal && !isSignedOut) setAccountModal(false); });
  document.getElementById('account-user-list').addEventListener('click', (event) => {
    const option = event.target.closest('[data-user-id]');
    if (!option) return;
    updateActiveUser(option.dataset.userId);
    setAccountModal(false);
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.account-area')) setAccountMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !isSignedOut) {
      setAccountMenu(false);
      setAccountModal(false);
    }
  });

  document.querySelectorAll('[data-view], [data-view-link]').forEach((button) => button.addEventListener('click', () => switchView(button.dataset.view || button.dataset.viewLink)));
  document.querySelectorAll('[data-management-module]').forEach((button) => button.addEventListener('click', () => {
    document.getElementById('management-detail-search').value = '';
    renderManagementDetail(button.dataset.managementModule);
    switchView('management-detail');
  }));
  document.querySelectorAll('.role-card[data-role]').forEach((button) => button.addEventListener('click', () => applyRole(button.dataset.role)));
  document.getElementById('role-restore').addEventListener('click', () => applyRole('admin'));
  document.querySelector('.menu-toggle').addEventListener('click', () => document.getElementById('sidebar').classList.toggle('open'));

  const modal = document.getElementById('movement-modal');
  document.querySelectorAll('[data-open-modal="movement"]').forEach((button) => button.addEventListener('click', () => {
    modal.classList.add('show'); modal.setAttribute('aria-hidden', 'false');
  }));
  document.querySelector('.modal-close').addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => { if (event.target === modal) closeModal(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeModal(); });
  function closeModal() { modal.classList.remove('show'); modal.setAttribute('aria-hidden', 'true'); }

  const search = document.querySelector('.search input');
  search?.addEventListener('input', (event) => {
    const query = event.target.value.trim().toLocaleLowerCase('es');
    renderTable(inventory.filter((row) => row.slice(1, 4).join(' ').toLocaleLowerCase('es').includes(query)));
    hydrateIcons();
  });

  document.getElementById('management-detail-search').addEventListener('input', (event) => renderManagementDetail(activeManagementModule, event.target.value));

  const qrWorkspace = document.getElementById('qr-workspace');
  const qrStatus = document.getElementById('qr-result-status');
  const revealQrResult = () => {
    qrWorkspace.classList.add('scanned');
    qrStatus.textContent = 'Código validado correctamente';
  };
  document.getElementById('simulate-qr').addEventListener('click', revealQrResult);
  document.getElementById('manual-qr-button').addEventListener('click', revealQrResult);
  document.getElementById('manual-qr').addEventListener('keydown', (event) => { if (event.key === 'Enter') revealQrResult(); });

  document.querySelectorAll('.option-card').forEach((button) => button.addEventListener('click', () => {
    document.querySelectorAll('.option-card').forEach((item) => item.classList.remove('chosen')); button.classList.add('chosen');
  }));
  document.querySelectorAll('.finish-options button').forEach((button) => button.addEventListener('click', () => {
    document.querySelectorAll('.finish-options button').forEach((item) => item.classList.remove('selected')); button.classList.add('selected');
  }));
});
