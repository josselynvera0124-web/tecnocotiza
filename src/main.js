
import 'bootstrap/dist/css/bootstrap.min.css';
import './style.css';

const servicios = [
  {
    id: 1,
    nombre: 'Mantenimiento de computadoras',
    descripcion: 'Limpieza y optimización de equipos.',
    categoria: 'Soporte técnico',
    precio: 25
  },
  {
    id: 2,
    nombre: 'Instalación de programas',
    descripcion: 'Instalación y configuración de software.',
    categoria: 'Soporte técnico',
    precio: 15
  },
  {
    id: 3,
    nombre: 'Reparación de laptops',
    descripcion: 'Diagnóstico y reparación de equipos.',
    categoria: 'Soporte técnico',
    precio: 35
  },
  {
    id: 4,
    nombre: 'Impresiones a color',
    descripcion: 'Impresión de documentos a color.',
    categoria: 'Impresión',
    precio: 0.50
  },
  {
    id: 5,
    nombre: 'Diseño de logotipo',
    descripcion: 'Diseño de identidad visual.',
    categoria: 'Diseño digital',
    precio: 30
  },
  {
    id: 6,
    nombre: 'Diseño de publicidad',
    descripcion: 'Diseños para redes sociales.',
    categoria: 'Diseño digital',
    precio: 20
  }
];

let cotizacion = JSON.parse(localStorage.getItem('cotizacion') || '[]');
let categoriaActual = 'Todas';
let busqueda = '';
let urgente = localStorage.getItem('urgente') === 'true';
let escenarios = JSON.parse(localStorage.getItem('escenarios') || '[]');

const formato = valor =>
  new Intl.NumberFormat('es-EC', {
    style: 'currency',
    currency: 'USD'
  }).format(valor);

document.querySelector('#app').innerHTML = `
  <nav class="navbar navbar-dark navbar-expand-lg">
    <div class="container">
      <a class="navbar-brand fw-bold" href="#">TecnoCotiza</a>
      <span class="text-white">Panel de cotizaciones</span>
    </div>
  </nav>

  <main class="container py-4">
    <section class="bienvenida mb-4">
      <span class="etiqueta">COTIZACIONES DIGITALES</span>
      <h1>Bienvenido a TecnoCotiza</h1>
      <p>Selecciona los servicios que necesitas y calcula tu presupuesto.</p>
    </section>

    <div class="row g-4">
      <section class="col-lg-7">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <h3>Catálogo de servicios</h3>
          <span class="badge text-bg-primary">6 servicios</span>
        </div>

        <input
          id="buscador"
          class="form-control mb-3"
          placeholder="Buscar un servicio..."
        >

        <div id="filtros" class="d-flex flex-wrap gap-2 mb-3">
          <button class="btn btn-primary btn-sm" data-categoria="Todas">Todas</button>
          <button class="btn btn-outline-primary btn-sm" data-categoria="Soporte técnico">Soporte técnico</button>
          <button class="btn btn-outline-primary btn-sm" data-categoria="Impresión">Impresión</button>
          <button class="btn btn-outline-primary btn-sm" data-categoria="Diseño digital">Diseño digital</button>
        </div>

        <div id="catalogo" class="row g-3"></div>
      </section>

      <section class="col-lg-5">
        <div class="panel-cotizacion">
          <h3>Mi cotización</h3>
          <p class="text-secondary">Resumen de los servicios seleccionados.</p>

          <div id="listaCotizacion">
            <div class="estado-vacio">
              Todavía no has agregado servicios.
            </div>
          </div>

          <hr>

          <div class="form-check form-switch mb-3">
            <input class="form-check-input" type="checkbox" id="urgente">
            <label class="form-check-label" for="urgente">
              Entrega urgente (+15%)
            </label>
          </div>

          <div class="d-flex justify-content-between mb-2">
            <span>Subtotal:</span>
            <strong id="subtotal">$0.00</strong>
          </div>

          <div class="d-flex justify-content-between mb-2">
            <span>Descuento:</span>
            <strong id="descuento">$0.00</strong>
          </div>

          <div class="d-flex justify-content-between mb-2">
            <span>Recargo urgente:</span>
            <strong id="recargo">$0.00</strong>
          </div>

          <div class="d-flex justify-content-between mb-2">
            <span>IVA (15%):</span>
            <strong id="iva">$0.00</strong>
          </div>

          <hr>

          <div class="d-flex justify-content-between total">
            <span>TOTAL:</span>
            <span id="total">$0.00</span>
          </div>

          <button id="limpiar" class="btn btn-outline-danger w-100 mt-3">
            Limpiar cotización
          </button>

          <button id="copiar" class="btn btn-primary w-100 mt-2">
            Copiar resumen
          </button>
                    <hr class="my-4">

          <h4 class="mb-3">Mis escenarios de cotización</h4>

          <div class="input-group mb-3">
            <input
              type="text"
              id="nombreEscenario"
              class="form-control"
              placeholder="Nombre del escenario"
            >
            <button id="guardarEscenario" class="btn btn-success">
              Guardar
            </button>
          </div>

          <div id="listaEscenarios">
            <div class="alert alert-info">
              Todavía no hay escenarios guardados.
            </div>
          </div>
        </div>
      </section>
    </div>
  </main>
`;

function mostrarEscenarios() {
  const contenedor = document.querySelector('#listaEscenarios');

  if (escenarios.length === 0) {
    contenedor.innerHTML = `
      <div class="alert alert-info">
        Todavía no hay escenarios guardados.
      </div>
    `;
    return;
  }

  contenedor.innerHTML = escenarios.map(escenario => `
    <div class="card mb-2">
      <div class="card-body">
        <h6>${escenario.nombre}</h6>
        <p class="mb-2">
         Total de la cotización:
         <strong class="text-primary">${formato(escenario.total)}</strong>
        </p>
        <p class="text-muted small">
         Escenario guardado: ${new Date(escenario.id).toLocaleDateString()}
        </p>
        <button
          class="btn btn-sm btn-outline-danger eliminarEscenario"
          data-id="${escenario.id}">
          Eliminar
        </button>
      </div>
    </div>
  `).join('');
}

function mostrarServicios() {
  const filtrados = servicios.filter(servicio => {
    const coincideCategoria =
      categoriaActual === 'Todas' ||
      servicio.categoria === categoriaActual;

    const coincideBusqueda =
      servicio.nombre.toLowerCase().includes(busqueda.toLowerCase());

    return coincideCategoria && coincideBusqueda;
  });

  document.querySelector('#catalogo').innerHTML =
    filtrados.length
      ? filtrados.map(servicio => `
          <div class="col-md-6">
            <div class="card servicio-card h-100">
              <div class="card-body">
                <span class="badge text-bg-light mb-2">
                  ${servicio.categoria}
                </span>
                <h5>${servicio.nombre}</h5>
                <p class="text-secondary small">${servicio.descripcion}</p>
                <div class="d-flex justify-content-between align-items-center">
                  <strong>${formato(servicio.precio)}</strong>
                  <button class="btn btn-sm btn-primary agregar"
                    data-id="${servicio.id}">
                    Agregar +
                  </button>
                </div>
              </div>
            </div>
          </div>
        `).join('')
      : '<div class="alert alert-warning">No se encontraron servicios.</div>';
}

function calcular() {
  const subtotal = cotizacion.reduce(
    (suma, item) => suma + item.precio * item.cantidad, 0
  );

  const descuento = cotizacion.reduce((suma, item) => {
    return suma + (item.cantidad >= 3
      ? item.precio * item.cantidad * 0.10
      : 0);
  }, 0);

  const base = subtotal - descuento;
  const recargo = urgente ? base * 0.15 : 0;
  const iva = (base + recargo) * 0.15;
  const total = base + recargo + iva;

  document.querySelector('#subtotal').textContent = formato(subtotal);
  document.querySelector('#descuento').textContent = formato(descuento);
  document.querySelector('#recargo').textContent = formato(recargo);
  document.querySelector('#iva').textContent = formato(iva);
  document.querySelector('#total').textContent = formato(total);
}

function mostrarCotizacion() {
  const contenedor = document.querySelector('#listaCotizacion');

  localStorage.setItem('cotizacion', JSON.stringify(cotizacion));
  localStorage.setItem('urgente', String(urgente));

  if (!cotizacion.length) {
    contenedor.innerHTML = `
      <div class="estado-vacio">
        Todavía no has agregado servicios.
      </div>`;
    calcular();
    return;
  }

  contenedor.innerHTML = cotizacion.map(item => `
    <div class="item-cotizacion">
      <div>
        <strong>${item.nombre}</strong>
        <div class="small text-secondary">${formato(item.precio)} c/u</div>
      </div>

      <div class="d-flex align-items-center gap-2">
        <button class="btn btn-sm btn-outline-secondary cantidad"
          data-id="${item.id}" data-cambio="-1">−</button>

        <span>${item.cantidad}</span>

        <button class="btn btn-sm btn-outline-secondary cantidad"
          data-id="${item.id}" data-cambio="1">+</button>

        <button class="btn btn-sm btn-outline-danger eliminar"
          data-id="${item.id}">×</button>
      </div>
    </div>
  `).join('');

  calcular();
}

document.querySelector('#catalogo').addEventListener('click', e => {
  const boton = e.target.closest('.agregar');
  if (!boton) return;

  const servicio = servicios.find(s => s.id === Number(boton.dataset.id));
  const existente = cotizacion.find(s => s.id === servicio.id);

  if (existente) {
    existente.cantidad++;
  } else {
    cotizacion.push({ ...servicio, cantidad: 1 });
  }

  mostrarCotizacion();
});

document.querySelector('#listaCotizacion').addEventListener('click', e => {
  const boton = e.target.closest('button');
  if (!boton) return;

  const id = Number(boton.dataset.id);
  const item = cotizacion.find(s => s.id === id);

  if (boton.classList.contains('cantidad')) {
    item.cantidad += Number(boton.dataset.cambio);

    if (item.cantidad <= 0) {
      cotizacion = cotizacion.filter(s => s.id !== id);
    }
  }

  if (boton.classList.contains('eliminar')) {
    cotizacion = cotizacion.filter(s => s.id !== id);
  }

  mostrarCotizacion();
});

document.querySelector('#buscador').addEventListener('input', e => {
  busqueda = e.target.value;
  mostrarServicios();
});

document.querySelector('#filtros').addEventListener('click', e => {
  const boton = e.target.closest('button');
  if (!boton) return;

  categoriaActual = boton.dataset.categoria;

  document.querySelectorAll('#filtros button').forEach(b => {
    b.className = b === boton
      ? 'btn btn-primary btn-sm'
      : 'btn btn-outline-primary btn-sm';
  });

  mostrarServicios();
});

document.querySelector('#urgente').addEventListener('change', e => {
  urgente = e.target.checked;
  localStorage.setItem('urgente', String(urgente));
  calcular();
});

document.querySelector('#limpiar').addEventListener('click', () => {
  cotizacion = [];
  localStorage.removeItem('cotizacion');
  document.querySelector('#urgente').checked = false;

  urgente = false;
  localStorage.removeItem('urgente');
  mostrarCotizacion();
});

document.querySelector('#copiar').addEventListener('click', async () => {
  if (!cotizacion.length) {
    alert('Agrega al menos un servicio para generar el resumen.');
    return;
  }

  const resumen = [
    'COTIZACIÓN TECNOCOTIZA',
    ...cotizacion.map(item =>
      `${item.nombre}: ${item.cantidad} x ${formato(item.precio)}`
    ),
    `TOTAL: ${document.querySelector('#total').textContent}`
  ].join('\n');

  try {
    await navigator.clipboard.writeText(resumen);
    alert('¡Resumen copiado correctamente!');
  } catch {
    alert('No se pudo copiar. Intenta desde localhost.');
  }
});

document.querySelector('#guardarEscenario').addEventListener('click', () => {
  const nombre = document.querySelector('#nombreEscenario').value.trim();

  if (nombre === '') {
    alert('Escribe un nombre para el escenario.');
    return;
  }

  if (cotizacion.length === 0) {
    alert('Agrega al menos un servicio a la cotización.');
    return;
  }

  const subtotal = cotizacion.reduce(
    (total, item) => total + item.precio * item.cantidad,
    0
  );

  const descuento = cotizacion.reduce(
    (total, item) => total + (item.cantidad >= 3 ? item.precio * item.cantidad * 0.10 : 0),
    0
  );

  const base = subtotal - descuento;
  const recargo = urgente ? base * 0.15 : 0;
  const iva = (base + recargo) * 0.15;
  const total = base + recargo + iva;

  escenarios.push({
    id: Date.now(),
    nombre,
    total
  });

  localStorage.setItem('escenarios', JSON.stringify(escenarios));

  document.querySelector('#nombreEscenario').value = '';

  mostrarEscenarios();

  alert('Escenario guardado correctamente.');
});

document.querySelector('#listaEscenarios').addEventListener('click', (e) => {
  if (e.target.classList.contains('eliminarEscenario')) {
    const id = Number(e.target.dataset.id);

    escenarios = escenarios.filter(escenario => escenario.id !== id);

    localStorage.setItem('escenarios', JSON.stringify(escenarios));

    mostrarEscenarios();
  }
});

mostrarServicios();
mostrarCotizacion();
document.querySelector('#urgente').checked = urgente;
mostrarEscenarios();