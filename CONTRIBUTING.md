# Cómo trabajamos

## Quién toca qué

| Persona | Archivos |
|---|---|
| Daniel | `js/sitio.js`, `js/modelo.js`, `js/demo.js`, `js/calculadora.js`, `css/demo.css`, `css/equipo.css`, `data/`, `scripts/`, `public/demo.html`, `public/calculadora.html`, `public/equipo.html`, `public/mapa.html`, `public/daniel.html`, `404.html` |
| Carlos | `index.html`, `css/global.css`, `css/inicio.css`, `js/inicio.js`, `images/`, `public/carlos.html` |
| Pedro | `public/startup.html`, `public/planes.html`, `css/planes.css`, `public/pedro.html` |
| Mario | `public/producto.html`, `public/faq.html`, `css/producto.css`, `public/mario.html` |
| Javier | `public/blog.html`, `public/socios.html`, `css/blog.css`, `js/blog.js`, `public/javier.html` |
| Juan | `public/contacto.html`, `public/legal.html`, `css/contacto.css`, `js/contacto.js`, `public/juan.html` |

Cada persona guarda su foto en `images/equipo/` y completa su bloque del `README.md`. Si necesitas un cambio en un archivo de otra persona, pídeselo.

## Normas

1. Un commit por cada avance que funcione, con un mensaje que diga qué cambia. Mínimo tres por persona, desde su propia cuenta y en momentos distintos.
2. Antes de empezar, `git pull --rebase`. Al terminar, `git push`. Nunca `git push --force`.
3. Rutas siempre relativas: desde `public/`, `../css/global.css`. Nunca empiezan por `/`.
4. Una sola etiqueta `<h1>` por página y `alt` en todas las imágenes.
5. Fotos personales reales, en JPG y de menos de 400 KB.
6. Sin librerías externas ni datos inventados presentados como reales.
7. No subas nada que no sepas explicar.

Después de cada subida, mira la pestaña **Actions** del repositorio. Una cruz roja indica qué hay que arreglar.
