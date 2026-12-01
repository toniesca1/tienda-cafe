// =========================================================
// LÓGICA DEL CARRITO
// El carrito se guarda en "localStorage": un pequeño almacén
// del navegador que no se borra al recargar ni al cambiar de
// página. Guardamos una lista como: [{ id: "kenia-nyeri", cantidad: 2 }]
// =========================================================
const CLAVE_CARRITO = "grano-tueste-carrito";

function leerCarrito() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];
  } catch (error) {
    return []; // si los datos guardados están corruptos, empezamos de cero
  }
}

function guardarCarrito(carrito) {
  localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
  actualizarContador();
}

function anadirAlCarrito(id) {
  const carrito = leerCarrito();
  const linea = carrito.find(item => item.id === id);
  if (linea) {
    linea.cantidad += 1;
  } else {
    carrito.push({ id: id, cantidad: 1 });
  }
  guardarCarrito(carrito);
}

function cambiarCantidad(id, cambio) {
  let carrito = leerCarrito();
  const linea = carrito.find(item => item.id === id);
  if (!linea) return;
  linea.cantidad += cambio;
  if (linea.cantidad <= 0) {
    carrito = carrito.filter(item => item.id !== id);
  }
  guardarCarrito(carrito);
}

function quitarDelCarrito(id) {
  guardarCarrito(leerCarrito().filter(item => item.id !== id));
}

function vaciarCarrito() {
  guardarCarrito([]);
}

// Une cada línea del carrito con los datos completos del producto
function lineasConDetalle() {
  return leerCarrito()
    .map(item => {
      const producto = PRODUCTOS.find(p => p.id === item.id);
      return producto ? { producto: producto, cantidad: item.cantidad } : null;
    })
    .filter(Boolean); // descarta productos que ya no existan
}

function totalUnidades() {
  return leerCarrito().reduce((suma, item) => suma + item.cantidad, 0);
}

function calcularSubtotal() {
  return lineasConDetalle().reduce((suma, l) => suma + l.producto.precio * l.cantidad, 0);
}

const ENVIO_GRATIS_DESDE = 30;
const COSTE_ENVIO = 3.95;

function calcularEnvio(subtotal) {
  return subtotal === 0 || subtotal >= ENVIO_GRATIS_DESDE ? 0 : COSTE_ENVIO;
}

// Actualiza el numerito del carrito en la cabecera
function actualizarContador() {
  document.querySelectorAll(".contador-carrito").forEach(el => {
    el.textContent = totalUnidades();
  });
}
