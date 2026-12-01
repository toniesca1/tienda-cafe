# Grano & Tueste — tienda de café de demostración

Mi primera web: una tienda de café ficticia hecha con HTML, CSS y JavaScript puros.
El carrito funciona (se guarda en el navegador), pero el pago es simulado: no se cobra nada.

## Estructura
| Archivo | Para qué sirve |
|---|---|
| `index.html` | Portada |
| `tienda.html` | Catálogo con filtros |
| `carrito.html` | Carrito y checkout simulado |
| `nosotros.html` | Historia y formulario de contacto |
| `css/styles.css` | Todo el diseño (colores en `:root`, arriba del todo) |
| `js/productos.js` | Lista de cafés: **aquí se añaden o cambian productos** |
| `js/carrito.js` | Lógica del carrito (`localStorage`) |
| `js/main.js` | Pinta productos, carrito, menú móvil y formularios |
| `servidor-local.ps1` | Servidor para probar en `http://localhost:8080` |

## Verla en tu ordenador
```powershell
powershell -ExecutionPolicy Bypass -File servidor-local.ps1
```
Abre http://localhost:8080 en el navegador. Ctrl+C para pararlo.

## Publicarla gratis en internet (GitHub Pages)
1. Instala Git: `winget install --id Git.Git -e` (y reinicia la terminal).
2. Crea una cuenta en https://github.com.
3. En GitHub: **New repository** → nombre `tienda-cafe` → Public → Create.
4. En esta carpeta:
   ```powershell
   git init
   git add .
   git commit -m "Primera versión de la tienda"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/tienda-cafe.git
   git push -u origin main
   ```
5. En GitHub: repositorio → **Settings → Pages** → Source: *Deploy from a branch* → `main` / `(root)` → Save.
6. En 1–2 minutos estará en `https://TU-USUARIO.github.io/tienda-cafe/`.

Cada vez que cambies algo: `git add .`, `git commit -m "qué cambié"`, `git push`.
