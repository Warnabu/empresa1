# Mariotech

Copiloto de triaje: ordena las alertas de seguridad por prioridad, explica cada puntuación y deja la decisión en manos del analista.

- **Web publicada:** https://warnabu.github.io/mariotech/
- **Repositorio:** https://github.com/Warnabu/mariotech

> Mariotech es una startup ficticia creada para la Práctica 2 de Introducción a la Ingeniería Informática (Universidad Francisco de Vitoria, curso 2026-2027).

Este archivo es el **Documento de Diseño Detallado (DDD)** del proyecto.

## Índice

1. [Diseño del producto](#1-diseño-del-producto)
2. [Criterios de asignación de roles](#2-criterios-de-asignación-de-roles)
3. [Mapa de navegación](#3-mapa-de-navegación)
4. [Tecnologías utilizadas](#4-tecnologías-utilizadas)
5. [Decisiones técnicas](#5-decisiones-técnicas)
6. [Selección de socios](#6-selección-de-socios)
7. [Descripción del trabajo realizado](#7-descripción-del-trabajo-realizado)
8. [Problemas encontrados](#8-problemas-encontrados)
9. [Conclusiones](#9-conclusiones)
10. [Uso de inteligencia artificial](#10-uso-de-inteligencia-artificial)

## 1. Diseño del producto

La Práctica 1 estudió el aprendizaje automático en ciberseguridad y llegó a una conclusión: su valor está en tareas acotadas y supervisadas, como un copiloto y no como un piloto automático. Mariotech convierte esa idea en un producto.

- **Problema:** los equipos de seguridad reciben más alertas de las que pueden revisar. Aparece la fatiga de alertas y las importantes se pierden entre falsos positivos.
- **Usuarios:** pymes y proveedores de seguridad gestionada con pocos analistas.
- **Propuesta de valor:** cada alerta recibe una puntuación y una explicación. El equipo empieza por lo importante y queda registrado quién decidió qué.
- **Autonomía gradual:** sombra (predice sin actuar), asistencia (sugiere) y automatización limitada (cierra alertas benignas con reglas).

<!-- MARIO: inicio -->
**Necesidades de los usuarios.** Los equipos de seguridad con pocos analistas reciben más alertas de las que pueden revisar. Necesitan ordenar la cola por prioridad, entender por qué una alerta merece atención antes que otra y no perder las graves entre falsos positivos. También necesitan mantener el control: saber qué propone el sistema, decidir ellos y dejar registro de cada decisión.

**Casos de uso.** Los tres modos de uso son también los tres planes. En **Sombra**, el equipo compara las puntuaciones del modelo con sus propias decisiones sin cambiar la cola. En **Asistencia**, el copiloto ordena las alertas y sugiere, y el analista decide en cada caso. En **Automatización limitada**, se cierran solas las alertas benignas que cumplen las reglas acordadas y el resto pasa a revisión. Son escenarios de diseño, no clientes reales ni resultados medidos.

**Prioridades del producto.** Primero, que cada puntuación se pueda explicar; después, que la decisión final y el registro queden en manos del equipo; y por último, que la autonomía se pueda dar por pasos, empezando por Sombra y avanzando solo cuando el equipo lo considere. Por eso el producto es un copiloto y no un piloto automático.
<!-- MARIO: fin -->

<!-- PEDRO: inicio -->
### Modelo de negocio

Mariotech plantea un modelo de suscripción mensual dirigido a pequeñas y medianas empresas y proveedores de servicios de seguridad. El precio depende del nivel de autonomía y asistencia que necesita cada cliente.

| Plan | Precio mensual | Características |
|---|---:|---|
| Sombra | 39 € | Predice y puntúa alertas sin intervenir. |
| Asistencia | 89 € | Ordena las alertas y recomienda prioridades al analista. |
| Automatización limitada | 179 € | Cierra alertas benignas que cumplen reglas previamente establecidas. |

Los precios son hipótesis creadas para el proyecto académico, no tarifas comerciales reales.

### Justificación económica

Para estudiar la viabilidad se ha planteado un escenario hipotético de 50 clientes, distribuidos de la siguiente manera:

- 40 % en Sombra.
- 40 % en Asistencia.
- 20 % en Automatización limitada.

Con esta distribución, el ingreso medio mensual por cliente sería de 87 €.

**Estimación de costes mensuales:**

| Concepto | Coste |
|---|---:|
| Seis integrantes: 500 € brutos por persona | 3.000 € |
| Estimación adicional del 30 % de costes empresariales | 900 € |
| Infraestructura y servicios | 120 € |
| Coste variable: 5 € por cliente | 5 € por cliente |

Con 50 clientes, los ingresos serían de 4.350 € mensuales. Los costes totales estimados serían de 4.270 €, por lo que el resultado sería un excedente de 80 €.

El punto de equilibrio se situaría aproximadamente en 50 clientes. Se trata de una estimación simplificada para el ejercicio académico: no incluye impuestos, inversión inicial ni otros gastos que podrían aparecer en una empresa real.
<!-- PEDRO: fin -->

## 2. Criterios de asignación de roles

Son seis personas para siete roles, así que una asume dos.

| Integrante | Rol | Motivo | Responsabilidad en la web |
|---|---|---|---|
| Pedro Núñez Mondelo | CEO y CFO | Es quien tiene más experiencia laboral | La startup, planes y modelo de negocio |
| Daniel García-Monedero | CTO | Formación en sistemas, redes y ciberseguridad | Arquitectura, repositorio, demo, calculadora, equipo y publicación |
| Mario Pedrosa Parra | CPO | Empieza la carrera: un área bien delimitada para aprender HTML | Producto y preguntas frecuentes |
| Javier Mesones Martín | CMO | Empieza la carrera: contenido y comunicación con HTML sencillo | Blog y socios |
| Juan Rodrigo Rivero Arroyo | COO | Formación en sistemas, redes y ciberseguridad | Contacto, información legal y revisión final |
| Carlos Luis Lagartera Labrador | UX/UI Lead | Formación en desarrollo de aplicaciones multiplataforma | Identidad visual, portada y experiencia de uso |

## 3. Mapa de navegación

```mermaid
flowchart TD
  I["index.html<br>Portada"] --> P["producto.html"]
  I --> D["demo.html"]
  I --> PL["planes.html"]
  I --> S["startup.html"]
  I --> E["equipo.html"]
  I --> B["blog.html"]
  I --> SO["socios.html"]
  I --> C["contacto.html"]
  I --> CA["calculadora.html"]
  I --> F["faq.html"]
  I --> L["legal.html"]
  I --> M["mapa.html"]
  E --> E1["pedro.html"]
  E --> E2["daniel.html"]
  E --> E3["mario.html"]
  E --> E4["javier.html"]
  E --> E5["juan.html"]
  E --> E6["carlos.html"]
```

El menú enlaza las ocho páginas principales y el pie, las otras cuatro. Las páginas personales se abren desde el organigrama. La web incluye también un [mapa del sitio](https://warnabu.github.io/mariotech/public/mapa.html).

## 4. Tecnologías utilizadas

| Tecnología | Papel en el proyecto |
|---|---|
| HTML | Contenido y estructura de cada página, con etiquetas semánticas |
| CSS | Una hoja global con variables de color y componentes, y hojas específicas para algunas secciones |
| JavaScript | Cabecera y pie comunes, menú del móvil, demo de triaje, calculadora, filtros del blog y validación del formulario. Sin librerías |
| JSON | Alertas simuladas de la demo (`data/alertas.json`) |
| Git y GitHub | Historial de cambios y trabajo en equipo |
| GitHub Pages | Publicación de la web |
| GitHub Actions | Comprobación automática en cada subida |
| Python y Node.js | Solo para las comprobaciones. La web no los necesita |

La tipografía es Archivo, con licencia SIL OFL, incluida en `fonts/`.

**Aprendizajes**

<!-- APRENDIZAJES: cada integrante añade una línea con su nombre y lo que ha aprendido -->
**Daniel García-Monedero:** aprendí la diferencia entre poner una clave SSH en mi cuenta, que abre todos mis repositorios, y una *deploy key*, que solo abre uno. También que, si cada persona tiene sus propios archivos, todo el equipo puede trabajar a la vez sin pisarse.

**Juan Rodrigo Rivero Arroyo:** aprendí a validar un formulario en el navegador, a mostrar errores accesibles junto a cada campo y a usar `textContent` en lugar de `innerHTML` para evitar XSS.

**Mario Pedrosa Parra:** aprendí a organizar una página HTML con secciones, títulos y listas, y a crear preguntas desplegables con `details` y `summary` sin JavaScript.

**Pedro Núñez Mondelo:** He aprendido cómo aplicar el aprendizaje automático al ámbito de la ciberseguridad y cómo utilizarlo para ayudar a priorizar alertas, manteniendo siempre la supervisión humana.

**Javier Mesones Martín:** He aprendido a estructurar páginas web con HTML, aplicar estilos con CSS y utilizar JavaScript para añadir funcionalidades interactivas, como los filtros de un blog. También he aprendido a organizar los cambios y guardarlos mediante commits en GitHub.

**Carlos Luis Lagartera Labrador:** venía de DAM y ya conocía buena parte de la técnica; aquí he aprendido a centrarme en un rol concreto dentro de un equipo, en mi caso la identidad visual y la experiencia de uso.

## 5. Decisiones técnicas

- **Cabecera y pie en un solo archivo.** `js/sitio.js` los genera en todas las páginas, así un cambio en el menú se hace una vez. A cambio, el menú necesita JavaScript; sin él se ofrece un enlace al mapa del sitio.
- **Rutas relativas.** La web se publica en una subcarpeta (`/mariotech/`), por lo que una ruta como `/css/global.css` fallaría. Cada página indica en `data-raiz` cómo llegar a la raíz.
- **Tipografía propia.** Se sirve desde el repositorio y así no se envían datos de los visitantes a terceros.
- **Modelo explicable.** La demo usa una regresión logística porque se puede mostrar cuánto aporta cada factor. Los pesos se han puesto a mano: no es un modelo entrenado y sus resultados no miden el rendimiento de un producto real.
- **Un responsable por archivo.** Reduce los conflictos de Git en un equipo con niveles distintos.

### Estructura

```text
index.html      Portada
404.html        Página de error
public/         Resto de páginas
css/            global.css y hojas específicas
js/             Navegación, demo, modelo, calculadora
images/         Imágenes; las fotos del equipo, en images/equipo/
data/           Alertas simuladas en JSON
fonts/          Tipografía y su licencia
scripts/        Comprobaciones
```

## 6. Selección de socios

<!-- JAVIER: inicio -->

**Selección de socios.** Para Mariotech hemos seleccionado cinco empresas de referencia dentro del ecosistema de la ciberseguridad: Sophos, S2 Grupo, Montimage, Wazuh y Elastic.

Sophos destaca por sus soluciones de detección y respuesta ante amenazas. S2 Grupo aporta experiencia en ciberseguridad y ciberinteligencia. Montimage trabaja en monitorización de redes y detección de anomalías. Wazuh ofrece una plataforma abierta de monitorización de seguridad y Elastic desarrolla herramientas de búsqueda, análisis y detección de amenazas.

Como referencia principal hemos elegido **Elastic**, porque sus herramientas de análisis, investigación y detección de alertas están especialmente relacionadas con la propuesta de Mariotech: ayudar a los analistas a gestionar mejor las alertas y priorizar las más importantes.

Estas empresas son referencias del sector seleccionadas por su relación con el proyecto. No se afirma que exista colaboración comercial ni acuerdo oficial con ellas.

<!-- JAVIER: fin -->

## 7. Descripción del trabajo realizado

El CTO creó el repositorio, la navegación, los estilos base y un esqueleto de todas las páginas, para que la web funcionara desde el principio. Cada integrante sustituye después el esqueleto de sus páginas. Las normas de trabajo están en [CONTRIBUTING.md](CONTRIBUTING.md).

<!-- JUAN: inicio -->
**Organización del equipo.** El CTO creó el repositorio, la navegación, los estilos base y un esqueleto de todas las páginas, y dejó las normas de trabajo en [CONTRIBUTING.md](CONTRIBUTING.md). Cada integrante tiene asignados sus propios archivos y una responsabilidad: Mario (CPO), producto y preguntas frecuentes; Pedro (CEO y CFO), startup, planes y modelo de negocio; Javier (CMO), blog y socios; Juan (COO), contacto, información legal y revisión final; Carlos (UX/UI), identidad visual, portada y experiencia de uso; y Daniel (CTO), arquitectura, demo, calculadora, equipo y publicación. Si alguien necesita un cambio en un archivo de otra persona, se lo pide. Así cada uno avanza sin pisar el trabajo de los demás.

**Proceso seguido.** Se partió del esqueleto común, con la cabecera, el menú, el pie y los scripts ya resueltos en `js/sitio.js`. Cada integrante sustituyó el contenido de sus páginas manteniendo las rutas relativas, un solo `<h1>` por página, texto alternativo en las imágenes y las comprobaciones automáticas. Antes de empezar se actualiza la rama con `git pull --rebase`, se hace un commit por cada parte terminada con un mensaje que explica qué cambia y se sube con `git push` sin usar `--force`. En cada subida, GitHub Actions ejecuta `scripts/comprobar.py` y `scripts/pruebas-modelo.js`; si algo falla, aparece una cruz roja en la pestaña Actions.

**Resultado de la revisión final (30 de diciembre).** Con todas las secciones terminadas, se revisaron las páginas en cuatro anchos de pantalla (1280, 768, 390 y 320 px): no hay enlaces internos rotos, imágenes sin cargar, errores de JavaScript ni contenido que se salga de la pantalla. En el formulario se probaron el envío vacío, un correo no válido y un envío correcto; valida cada campo y no envía datos. También se probaron los filtros del blog. La revisión se hizo con pruebas automáticas en el navegador, preparadas con Claude por encargo de Daniel.
<!-- JUAN: fin -->

<!-- CARLOS: inicio -->
**Identidad visual.** El logotipo son tres barras, como una cola de alertas ordenada: la de arriba, más larga y en amarillo, es la que hay que mirar; las grises pueden esperar. El mismo símbolo sirve de favicon, y el nombre está dibujado con trazos en `images/logo.svg` para que se vea igual en cualquier equipo. La imagen que aparece al compartir el enlace repite la idea y el lema.

**Colores y tipografía.** La regla es que el amarillo significa «mira esto», por eso se usa poco. Sobre blanco casi no contrasta (1,6), así que no se usa para texto sobre fondo claro; sirve de fondo con letra oscura o como color sobre fondo oscuro (11,2). El texto normal tiene un contraste de 16,3 y el gris secundario, de 6,4, por encima del mínimo recomendado de 4,5. Se mantiene Archivo: ya se sirve desde el repositorio y se lee bien en el móvil.

**Experiencia de uso.** La portada va del problema a la solución y termina en contacto, con accesos a la demo, el equipo y el blog. La captura es de la demo real y avisa de que las alertas son simuladas. La cabecera se queda fija al bajar, el foco de teclado se ve también sobre fondos oscuros y se revisaron las páginas en ancho de móvil, el contraste y el manejo del menú con teclado.
<!-- CARLOS: fin -->

## 8. Problemas encontrados

| Problema | Solución |
|---|---|
| GitHub Pages muestra `404.html` desde cualquier nivel de carpetas y las rutas relativas dejan de funcionar | Es la única página con rutas absolutas (`/mariotech/...`) |
| La demo no carga las alertas si se abre el archivo con doble clic, porque el navegador bloquea `fetch` en `file://` | Se muestra un mensaje y se usa un servidor local para probar |
| Con los umbrales iniciales, el modelo da por benigna una amenaza real: una regla de reenvío de correo | Se deja así y se explica en los resultados, porque muestra por qué hace falta supervisión humana |
| Al cambiar el nombre provisional, la dirección de GitHub Pages cambió de `/empresa1/` a `/mariotech/` y la antigua dejó de servir | Se actualizaron las rutas absolutas de `404.html` y de `scripts/comprobar.py`, y se publicó de nuevo |
| En el formulario de contacto, el botón «Limpiar» no vaciaba los campos porque el evento `reset` volvía a llamar a `formulario.reset()` después de `preventDefault()` | Se dejó que el navegador hiciera el reset nativo y el script solo limpia los errores y la confirmación |
| La foto para la página personal de Mario no era cuadrada (1080 × 1440 px) y pesaba 184 KB | Se recortó a 640 × 640 px y se guardó como JPG de 57,3 KB, por debajo del límite de 400 KB |
| Uno de los retos ha sido transformar la idea inicial del proyecto en una propuesta de empresa, definiendo sus servicios, sus planes y un modelo de negocio coherente | Para solucionarlo, trabajé en la organización de los servicios, establecí tres planes de suscripción y elaboré una estimación de ingresos y costes para estudiar su viabilidad |
| Al pegar un archivo generado con IA, se coló un resto de texto (`html` entre acentos graves) que se veía al principio de una página | Se quitó y `scripts/comprobar.py` ahora detecta ese tipo de restos |
| El contorno que marca el foco del teclado no se distinguía sobre las secciones oscuras | En esas zonas se pinta en amarillo y separado del elemento |
| La cabecera debía quedarse fija, pero `position: sticky` no hacía nada porque su contenedor medía lo mismo que ella | Se fija el `<header>` entero y se deja hueco con `scroll-padding-top` |

## 9. Conclusiones

**Producto.** Mariotech lleva a la práctica la conclusión de nuestro primer trabajo: el aprendizaje automático es más útil como copiloto que como piloto automático. La demo lo muestra también cuando falla. Con los umbrales iniciales detecta 4 de las 5 amenazas simuladas y, en modo automatización, cierra la quinta. Con un umbral más prudente señala las cinco, a cambio de revisar una alerta más. Su límite principal es que los pesos están puestos a mano: para ser un producto real habría que entrenarlo con decisiones de analistas y evaluarlo con datos que no haya visto.

**Colaboración.** Los seis integrantes han contribuido desde su propia cuenta. Repartir los archivos permitió trabajar a la vez, aunque el ritmo fue desigual: unas partes se terminaron el primer día y otras, el último. En otro proyecto fijaríamos fechas intermedias para cada uno.

**Decisiones técnicas.** Tener el menú y el pie en un solo archivo facilitó añadir el logotipo y cambiar el nombre en toda la web. Las comprobaciones automáticas evitaron enlaces rotos, pero no lo detectan todo: un resto de texto pegado llegó a publicarse y hubo que ampliarlas. No usar librerías mantiene la web ligera, con menos de 1 MB.

**Conocimientos adquiridos.** Cada integrante ha trabajado sobre todo lo relacionado con su rol, como recoge el apartado de aprendizajes: permisos y organización en GitHub, validación accesible de formularios, estructura en HTML, filtros con JavaScript, identidad visual y aplicación del aprendizaje automático a la ciberseguridad. Todos hemos usado IA como apoyo, y eso nos obliga a revisar y entender lo que entregamos.

## 10. Uso de inteligencia artificial

El enunciado permite usar IA como apoyo. La arquitectura, el código y los textos de la parte del CTO se han elaborado con Claude (Anthropic), por encargo de Daniel García-Monedero. Los commits realizados así figuran con autoría de Daniel y con Claude como `committer`.

**Juan Rodrigo Rivero Arroyo:** para mi parte usé DeepSeek como apoyo para redactar y revisar el código y los textos del formulario, la página legal y mi perfil. Comprobé el resultado en el navegador y en móvil antes de subirlo.

**Mario Pedrosa Parra:** utilicé Claude para preparar el borrador de la página de producto, las preguntas frecuentes y mi presentación personal. Revisé y probé el resultado en el ordenador y en el móvil antes de subirlo.

**Pedro Núñez Mondelo:** utilicé ChatGPT como apoyo para aprender HTML, CSS y JavaScript, resolver dudas y comprender mejor la estructura, el diseño y la programación de las páginas web. Revisé el código y los resultados durante el desarrollo del proyecto.

**Javier Mesones Martín:** he utilizado ChatGPT como apoyo para comprender HTML, CSS y JavaScript, preparar y revisar el contenido de las páginas del blog y socios, y resolver dudas durante el desarrollo.

**Carlos Luis Lagartera Labrador:** he usado Claude (Anthropic) para escribir el código y los textos de mi parte, diseñar el logotipo y la imagen para redes, revisar la web y quitar el fondo de mi foto con Paint. La foto es real. Vi los cambios en vista previa y los subí yo desde la web de GitHub.

## Probar la web en local

```bash
python3 -m http.server 8000
# Abre http://localhost:8000

python3 scripts/comprobar.py
node scripts/pruebas-modelo.js
```
