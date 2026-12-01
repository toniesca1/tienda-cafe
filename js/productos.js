// =========================================================
// DATOS DE LOS PRODUCTOS
// Un "array" (lista) de "objetos". Cada objeto es un café
// con sus propiedades. Para añadir un café nuevo, copia un
// bloque { ... } y cambia los valores (el id debe ser único).
// =========================================================
const PRODUCTOS = [
  {
    id: "etiopia-yirgacheffe",
    nombre: "Etiopía Yirgacheffe",
    origen: "Etiopía",
    tueste: "Claro",
    notas: "Floral, bergamota y melocotón. Ligero y muy aromático.",
    precio: 12.5,
    peso: "250 g",
    color: "#d9a066",
    destacado: true
  },
  {
    id: "colombia-huila",
    nombre: "Colombia Huila",
    origen: "Colombia",
    tueste: "Medio",
    notas: "Caramelo, manzana roja y chocolate con leche. Equilibrado.",
    precio: 11.0,
    peso: "250 g",
    color: "#b5713f",
    destacado: true
  },
  {
    id: "brasil-cerrado",
    nombre: "Brasil Cerrado",
    origen: "Brasil",
    tueste: "Oscuro",
    notas: "Cacao, avellana tostada y cuerpo intenso. Perfecto con leche.",
    precio: 9.9,
    peso: "250 g",
    color: "#6b3e26",
    destacado: true
  },
  {
    id: "guatemala-antigua",
    nombre: "Guatemala Antigua",
    origen: "Guatemala",
    tueste: "Medio",
    notas: "Chocolate negro, especias suaves y final largo.",
    precio: 11.8,
    peso: "250 g",
    color: "#8c5332",
    destacado: false
  },
  {
    id: "kenia-nyeri",
    nombre: "Kenia Nyeri",
    origen: "Kenia",
    tueste: "Claro",
    notas: "Grosella negra, pomelo y acidez brillante.",
    precio: 14.2,
    peso: "250 g",
    color: "#c98a5a",
    destacado: false
  },
  {
    id: "mezcla-casa",
    nombre: "Mezcla de la Casa",
    origen: "Mezcla",
    tueste: "Oscuro",
    notas: "Brasil y Colombia. Nuestro espresso diario: dulce y redondo.",
    precio: 8.5,
    peso: "250 g",
    color: "#4a2a1b",
    destacado: false
  }
];

// Dibuja una bolsa de café en SVG con el color del producto.
// Así no necesitamos fotos: cada café tiene su "imagen" propia.
function dibujarBolsa(producto) {
  return `
    <svg viewBox="0 0 120 150" role="img" aria-label="Bolsa de ${producto.nombre}">
      <path d="M20 20 L100 20 L108 140 L12 140 Z" fill="${producto.color}"/>
      <rect x="20" y="12" width="80" height="12" rx="3" fill="#2b1a12"/>
      <rect x="30" y="55" width="60" height="50" rx="6" fill="#fffdf9"/>
      <text x="60" y="76" text-anchor="middle" font-family="Georgia" font-size="11" fill="#2b1a12">${producto.origen}</text>
      <text x="60" y="94" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#6e5a4e">${producto.tueste.toUpperCase()}</text>
    </svg>`;
}

// Convierte un número en precio con formato español: 12.5 -> "12,50 €"
function formatearPrecio(numero) {
  return numero.toLocaleString("es-ES", { style: "currency", currency: "EUR" });
}
