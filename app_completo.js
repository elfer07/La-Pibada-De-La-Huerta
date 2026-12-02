const API_URL = 'http://localhost:3000/api';

// Al cargar la página, verificamos si había sesión iniciada y cargamos el portfolio
document.addEventListener('DOMContentLoaded', () => {
  verificarEstadoSesion();
  cargarPortfolio();
});

// ==========================================
// 1. LEER Y MOSTRAR DATOS DEL BACKEND (GET)
// ==========================================
async function cargarPortfolio() {
  try {
    const respuesta = await fetch(`${API_URL}/portfolio`);
    const datos = await respuesta.json();

    renderizarPerfil(datos.perfil);
    renderizarRedes(datos.redes);
    renderizarEstudios(datos.estudios);
    renderizarHabilidades(datos.habilidades);
    renderizarExperiencia(datos.experiencia);
  } catch (error) {
    console.error('Error conectando al backend:', error);
    alert('No se pudo conectar con el servidor backend. ¿Ejecutaste node server.js?');
  }
}

function renderizarPerfil(perfil) {
  document.getElementById('foto-usuario').src = perfil.foto;
  document.getElementById('nombre-usuario').textContent = perfil.nombre;
  document.getElementById('descripcion-usuario').textContent = perfil.descripcion;

  // Precargar los inputs de edición con los datos actuales
  document.getElementById('edit-nombre').value = perfil.nombre;
  document.getElementById('edit-foto').value = perfil.foto;
  document.getElementById('edit-descripcion').value = perfil.descripcion;
}

function renderizarRedes(redes) {
  const contenedor = document.getElementById('lista-redes');
  contenedor.innerHTML = '';

  const catalogoRedes = [
    { clave: 'instagram', nombre: 'Instagram', clase: 'red-instagram' },
    { clave: 'github', nombre: 'GitHub', clase: 'red-github' },
    { clave: 'linkedin', nombre: 'LinkedIn', clase: 'red-linkedin' },
    { clave: 'x', nombre: 'X', clase: 'red-x' },
    { clave: 'facebook', nombre: 'Facebook', clase: 'red-facebook' }
  ];

  catalogoRedes.forEach(red => {
    const url = redes[red.clave];
    // Si tiene una URL cargada, creamos el botón visible
    if (url && url.trim() !== '') {
      contenedor.innerHTML += `
        <a href="${url}" target="_blank" class="btn-red ${red.clase}">
          ${red.nombre}
        </a>
      `;
    }
    // Precargamos el input del panel de administrador
    document.getElementById(`red-${red.clave}`).value = url || '';
  });
}

function renderizarEstudios(estudios) {
  const contenedor = document.getElementById('lista-estudios');
  contenedor.innerHTML = '';

  estudios.forEach(est => {
    contenedor.innerHTML += `
      <div class="tarjeta">
        <div>
          <h3>${est.titulo}</h3>
          <p>${est.institucion} | <small>${est.anio}</small></p>
        </div>
        <button class="btn-borrar solo-admin" onclick="eliminarItem('estudios', ${est.id})">Eliminar</button>
      </div>
    `;
  });
}

function renderizarHabilidades(habilidades) {
  const contenedor = document.getElementById('lista-habilidades');
  contenedor.innerHTML = '';

  habilidades.forEach(hab => {
    contenedor.innerHTML += `
      <div class="badge-habilidad">
        <span>${hab.nombre} (${hab.nivel})</span>
        <button class="btn-borrar solo-admin" onclick="eliminarItem('habilidades', ${hab.id})">✕</button>
      </div>
    `;
  });
}

function renderizarExperiencia(experiencias) {
  const contenedor = document.getElementById('lista-experiencia');
  contenedor.innerHTML = '';

  experiencias.forEach(exp => {
    contenedor.innerHTML += `
      <div class="tarjeta">
        <div>
          <h3>${exp.puesto} - ${exp.empresa}</h3>
          <small>${exp.anio}</small>
          <p>${exp.detalle}</p>
        </div>
        <button class="btn-borrar solo-admin" onclick="eliminarItem('experiencia', ${exp.id})">Eliminar</button>
      </div>
    `;
  });
}

// ==========================================
// 2. GESTIÓN DE SESIÓN (LOGIN / LOGOUT)
// ==========================================
const modalLogin = document.getElementById('modal-login');

document.getElementById('btn-abrir-login').addEventListener('click', () => {
  modalLogin.classList.remove('oculto');
});

document.getElementById('btn-cerrar-modal').addEventListener('click', () => {
  modalLogin.classList.add('oculto');
});

document.getElementById('btn-ingresar').addEventListener('click', async () => {
  const username = document.getElementById('input-user').value;
  const password = document.getElementById('input-pass').value;

  const respuesta = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });

  const resultado = await respuesta.json();

  if (respuesta.ok) {
    localStorage.setItem('tokenAdmin', resultado.token);
    modalLogin.classList.add('oculto');
    verificarEstadoSesion();
  } else {
    alert(resultado.error);
  }
});

document.getElementById('btn-logout').addEventListener('click', () => {
  localStorage.removeItem('tokenAdmin');
  verificarEstadoSesion();
});

function verificarEstadoSesion() {
  const token = localStorage.getItem('tokenAdmin');
  if (token) {
    document.body.classList.add('modo-admin');
  } else {
    document.body.classList.remove('modo-admin');
  }
}

// ==========================================
// 3. FUNCIONES DE EDICIÓN (PUT, POST, DELETE)
// ==========================================

// Actualizar Perfil
document.getElementById('btn-guardar-perfil').addEventListener('click', async () => {
  const nombre = document.getElementById('edit-nombre').value;
  const foto = document.getElementById('edit-foto').value;
  const descripcion = document.getElementById('edit-descripcion').value;

  const respuesta = await fetch(`${API_URL}/perfil`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': localStorage.getItem('tokenAdmin')
    },
    body: JSON.stringify({ nombre, foto, descripcion })
  });

  if (respuesta.ok) {
    cargarPortfolio();
    alert('Perfil actualizado');
  } else {
    alert('Error al actualizar');
  }
});

// GUARDAR REDES SOCIALES
document.getElementById('btn-guardar-redes').addEventListener('click', async () => {
  const objetoRedes = {
    instagram: document.getElementById('red-instagram').value,
    github: document.getElementById('red-github').value,
    linkedin: document.getElementById('red-linkedin').value,
    x: document.getElementById('red-x').value,
    facebook: document.getElementById('red-facebook').value
  };

  const respuesta = await fetch(`${API_URL}/redes`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': localStorage.getItem('tokenAdmin')
    },
    body: JSON.stringify(objetoRedes)
  });

  if (respuesta.ok) {
    cargarPortfolio();
    alert('Redes sociales actualizadas');
  } 
});

// Agregar Estudio
async function agregarEstudio() {
  const titulo = document.getElementById('est-titulo').value;
  const institucion = document.getElementById('est-institucion').value;
  const anio = document.getElementById('est-anio').value;

  await enviarNuevoItem('estudios', { titulo, institucion, anio });
  document.getElementById('est-titulo').value = '';
  document.getElementById('est-institucion').value = '';
  document.getElementById('est-anio').value = '';
}

// Agregar Habilidad
async function agregarHabilidad() {
  const nombre = document.getElementById('hab-nombre').value;
  const nivel = document.getElementById('hab-nivel').value;

  await enviarNuevoItem('habilidades', { nombre, nivel });
  document.getElementById('hab-nombre').value = '';
}

// Agregar Experiencia
async function agregarExperiencia() {
  const puesto = document.getElementById('exp-puesto').value;
  const empresa = document.getElementById('exp-empresa').value;
  const anio = document.getElementById('exp-anio').value;
  const detalle = document.getElementById('exp-detalle').value;

  await enviarNuevoItem('experiencia', { puesto, empresa, anio, detalle });
  document.getElementById('exp-puesto').value = '';
  document.getElementById('exp-empresa').value = '';
  document.getElementById('exp-anio').value = '';
  document.getElementById('exp-detalle').value = '';
}

// Función reutilizable para hacer POST a cualquier sección
async function enviarNuevoItem(seccion, objetoDatos) {
  const respuesta = await fetch(`${API_URL}/${seccion}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': localStorage.getItem('tokenAdmin')
    },
    body: JSON.stringify(objetoDatos)
  });

  if (respuesta.ok) {
    cargarPortfolio();
  } else {
    alert('No tienes permiso o hubo un error.');
  }
}

// Función reutilizable para borrar cualquier elemento
async function eliminarItem(seccion, id) {
  if (!confirm('¿Seguro que deseas eliminar este elemento?')) return;

  const respuesta = await fetch(`${API_URL}/${seccion}/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': localStorage.getItem('tokenAdmin')
    }
  });

  if (respuesta.ok) {
    cargarPortfolio();
  }
}
