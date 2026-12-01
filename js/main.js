// =========================================================
// CÓDIGO COMÚN A TODAS LAS PÁGINAS
// Cada bloque comprueba si existe su elemento en la página
// (por ejemplo, #catalogo) y solo entonces actúa.
// =========================================================

// ---------- Menú del móvil ----------
const botonMenu = document.querySelector(".menu-boton");
const menu = document.querySelector(".menu");
if (botonMenu && menu) {
  botonMenu.addEventListener("click", () => {
    const abierto = menu.classList.toggle("abierto");
    botonMenu.setAttribute("aria-expanded", abierto);
    botonMenu.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
  });
}

actualizarContador();

// ---------- Aviso flotante ----------
let temporizadorAviso;
function mostrarAviso(texto) {
  let aviso = document.querySelector(".aviso");
  if (!aviso) {
    aviso = document.createElement("div");
    aviso.className = "aviso";
    aviso.setAttribute("role", "status");
    document.body.appendChild(aviso);
  }
  aviso.textContent = texto;
  aviso.classList.add("visible");
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => aviso.classList.remove("visible"), 2200);
}

// ---------- Tarjeta de producto (HTML generado con JS) ----------
function crearTarjeta(producto) {
  return `
    <article class="producto">
      <div class="producto__imagen">${dibujarBolsa(producto)}</div>
      <div class="producto__cuerpo">
        <h3>${producto.nombre}</h3>
        <p class="producto__meta">
          <span class="chip">${producto.origen}</span>
          <span class="chip">Tueste ${producto.tueste.toLowerCase()}</span>
          ${producto.peso}
        </p>
        <p class="producto__notas">${producto.notas}</p>
        <div class="producto__pie">
          <span class="producto__precio">${formatearPrecio(producto.precio)}</span>
          <button class="boton" data-anadir="${producto.id}">Añadir</button>
        </div>
      </div>
    </article>`;
}

function pintarProductos(contenedor, lista) {
  contenedor.innerHTML = lista.length
    ? lista.map(crearTarjeta).join("")
    : '<p class="sin-resultados">No hay cafés con esos filtros.</p>';
}

// Un único "escuchador" para todos los botones "Añadir" (delegación de eventos)
document.addEventListener("click", evento => {
  const boton = evento.target.closest("[data-anadir]");
  if (!boton) return;
  const producto = PRODUCTOS.find(p => p.id === boton.dataset.anadir);
  anadirAlCarrito(producto.id);
  mostrarAviso(`${producto.nombre} añadido al carrito ☕`);
});

// ---------- Portada: cafés destacados ----------
const destacados = document.querySelector("#destacados");
if (destacados) {
  pintarProductos(destacados, PRODUCTOS.filter(p => p.destacado));
}

// ---------- Tienda: catálogo con filtros ----------
const catalogo = document.querySelector("#catalogo");
if (catalogo) {
  const filtroTueste = document.querySelector("#filtro-tueste");
  const filtroOrden = document.querySelector("#filtro-orden");

  function actualizarCatalogo() {
    let lista = PRODUCTOS.slice(); // copia para no alterar el original
    if (filtroTueste.value !== "todos") {
      lista = lista.filter(p => p.tueste === filtroTueste.value);
    }
    if (filtroOrden.value === "precio-asc") lista.sort((a, b) => a.precio - b.precio);
    if (filtroOrden.value === "precio-desc") lista.sort((a, b) => b.precio - a.precio);
    pintarProductos(catalogo, lista);
  }

  filtroTueste.addEventListener("change", actualizarCatalogo);
  filtroOrden.addEventListener("change", actualizarCatalogo);
  actualizarCatalogo();
}

// ---------- Página del carrito ----------
const zonaCarrito = document.querySelector("#zona-carrito");
if (zonaCarrito) {
  function pintarCarrito() {
    const lineas = lineasConDetalle();

    if (lineas.length === 0) {
      zonaCarrito.innerHTML = `
        <div class="carrito-vacio">
          <h2>Tu carrito está vacío</h2>
          <p>¿Un cafecito? Echa un vistazo a nuestros granos.</p>
          <a href="tienda.html" class="boton">Ir a la tienda</a>
        </div>`;
      return;
    }

    const subtotal = calcularSubtotal();
    const envio = calcularEnvio(subtotal);
    const falta = ENVIO_GRATIS_DESDE - subtotal;

    zonaCarrito.innerHTML = `
      <div class="carrito">
        <div>
          ${lineas.map(({ producto, cantidad }) => `
            <div class="linea-carrito">
              ${dibujarBolsa(producto)}
              <div>
                <h3>${producto.nombre}</h3>
                <p>${formatearPrecio(producto.precio)} · ${producto.peso}</p>
                <button class="quitar" data-quitar="${producto.id}">Quitar</button>
              </div>
              <div class="cantidad">
                <button data-cambio="-1" data-id="${producto.id}" aria-label="Quitar una unidad">−</button>
                <span>${cantidad}</span>
                <button data-cambio="1" data-id="${producto.id}" aria-label="Añadir una unidad">+</button>
              </div>
              <span class="linea-carrito__precio">${formatearPrecio(producto.precio * cantidad)}</span>
            </div>`).join("")}
        </div>

        <aside class="resumen">
          <h2>Resumen</h2>
          <div class="resumen__fila"><span>Subtotal</span><span>${formatearPrecio(subtotal)}</span></div>
          <div class="resumen__fila"><span>Envío</span><span>${envio === 0 ? "Gratis" : formatearPrecio(envio)}</span></div>
          <div class="resumen__fila resumen__total"><span>Total</span><span>${formatearPrecio(subtotal + envio)}</span></div>
          ${falta > 0 ? `<p class="resumen__aviso">Te faltan ${formatearPrecio(falta)} para el envío gratis.</p>` : ""}
          <a href="#checkout" class="boton boton--ancho">Tramitar pedido</a>
        </aside>
      </div>

      <section id="checkout" class="seccion">
        <h2>Datos de envío</h2>
        <p class="resumen__aviso">Esto es una tienda de demostración: no se cobrará nada ni se enviarán tus datos a ningún sitio.</p>
        <form class="formulario" id="form-checkout">
          <label>Nombre completo <input name="nombre" required autocomplete="name"></label>
          <label>Email <input name="email" type="email" required autocomplete="email"></label>
          <label>Dirección <input name="direccion" required autocomplete="street-address"></label>
          <button class="boton" type="submit">Confirmar pedido (simulado)</button>
        </form>
      </section>`;
  }

  // Clicks dentro del carrito: +, − y Quitar
  zonaCarrito.addEventListener("click", evento => {
    const botonCambio = evento.target.closest("[data-cambio]");
    const botonQuitar = evento.target.closest("[data-quitar]");
    if (botonCambio) {
      cambiarCantidad(botonCambio.dataset.id, Number(botonCambio.dataset.cambio));
      pintarCarrito();
    }
    if (botonQuitar) {
      quitarDelCarrito(botonQuitar.dataset.quitar);
      pintarCarrito();
    }
  });

  // Envío del formulario: simulamos la compra
  zonaCarrito.addEventListener("submit", evento => {
    evento.preventDefault(); // evita que el navegador recargue la página
    const nombre = new FormData(evento.target).get("nombre");
    const numeroPedido = Math.floor(100000 + Math.random() * 900000);
    vaciarCarrito();
    zonaCarrito.innerHTML = `
      <div class="carrito-vacio">
        <div class="mensaje-ok">
          <h2>¡Gracias, ${nombre.replace(/[<>&"]/g, "")}!</h2>
          <p>Tu pedido simulado nº ${numeroPedido} se ha registrado. En una tienda real, aquí llegaría el email de confirmación.</p>
        </div>
        <p><a href="tienda.html" class="boton">Seguir comprando</a></p>
      </div>`;
  });

  pintarCarrito();
}

// ---------- Formulario de contacto ----------
const formContacto = document.querySelector("#form-contacto");
if (formContacto) {
  formContacto.addEventListener("submit", evento => {
    evento.preventDefault();
    formContacto.outerHTML = '<p class="mensaje-ok">¡Mensaje recibido! (Demo: no se ha enviado a ningún sitio.)</p>';
  });
}
