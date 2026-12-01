# Ingeniería inversa · <Sitio de referencia>

> Historia H1.1. Estudia el sitio con las DevTools del navegador (F12) y documenta al menos
> 10 hallazgos con capturas. Guarda las capturas en `docs/img/`.
>
> Reglas: se recrea la experiencia, no la marca. No descargues sus archivos; no recrees
> pantallas de inicio de sesión ni de pago.

## 1. Estructura (pestaña Elements)

- ¿Qué etiquetas semánticas usa (`header`, `nav`, `main`, `article`…)? ¿Cuáles faltan?
- ¿Cómo está organizado el layout (Flexbox, Grid)?
En el árbol DOM se observan etiquetas <section> (como <section nonce id="application:home-page">), contenedores <div> con clases generadas dinámicamente (tipo Homestyles__SectionContainer-sc-...) y múltiples etiquetas <script> en el <body>`[span_1](start_span)[span_1](end_span). Predominan los contenedores genéricos (`<div> y <section>) sobre etiquetas semánticas específicas como <main> o `<article>`[span_2](start_span)[span_2](end_span).
  - Organización del layout: Se estructura mediante secciones verticales (SectionContainer) y estilos generados con CSS-in-JS (styled-components) que agrupan el encabezado con ubicación y buscador, el carrusel de categorías y la cuadrícula de tarjetas de locales[span_3](start_span)[span_3](end_span)[span_4](start_span)[span_4](end_span).

## 2. Sistema de diseño (pestaña Elements → Computed)
| Elemento | Valor |
| :--- | :--- |
| Color principal | Rojo característico de PedidosYa (encabezado, botón de búsqueda y acentos)[span_7](start_span)[span_7](end_span)[span_8](start_span)[span_8](end_span) |
| Color de fondo | Blanco y tonos claros en tarjetas y fondo principal[span_9](start_span)[span_9](end_span)[span_10](start_span)[span_10](end_span) |
| Tipografía | "TT Commons Pro[span_11](start_span)"[span_11](end_span) |
| Reinicio CSS | margin: 0px; padding: 0px; box-sizing: border-box;[span_12](start_span)[span_12](end_span) |

| Elemento | Valor |
| --- | --- |
| Color principal | |
| Color de fondo | |
| Tipografía de títulos | |
| Tipografía de texto | |
| Tamaño base del texto | |
| Espaciado típico | |
| Radio de bordes | |

## 3. Red (pestaña Network → Fetch/XHR)

- ¿Qué peticiones hace al cargar? ¿A qué URL?
- Al cargar https://www.pedidosya.com.ve/ se cargan scripts en el cuerpo del documento (incluyendo rutas como /metrics/) y recursos necesarios para armar la vista inicial.
- ¿Qué formato tienen los datos (JSON)? Pega un ejemplo resumido.
- Los datos de configuración y contenido se manejan en estructuras tipo JSON y scripts embebidos en el DOM. Ejemplo: {"ubicacion": "Caracas", "seccion": "home", "estado": "activo"}
- ¿Qué pasa en la red cuando filtras o buscas?
-  Al usar el buscador o seleccionar categorías se actualizan los resultados y filtros en la interfaz; en cargas o acciones intensivas también puede activarse una verificación anti-bot.

## 4. Estado (pestaña Application)

- ¿Qué guarda en la URL (parámetros)?
-  Incluye parámetros de seguimiento y campaña (como utm_source) al abrir o compartir el enlace.
- ¿Qué guarda en cookies y localStorage?
- Guarda datos en IndexedDB, cookies y almacenamiento local (como la ubicación seleccionada, por ejemplo Caracas, y preferencias de sesión).

## 5. Rendimiento y accesibilidad (pestaña Lighthouse)

| Métrica | Sitio original | Mi versión |
| --- | --- | --- |
| Rendimiento | 26 |
| Accesibilidad | 98 |
| Buenas prácticas | 50 |

## 6. Hallazgos

| # | Hallazgo | Captura |
| --- | --- | --- |
| 1 | | En Lighthouse el sitio original obtiene un puntaje bajo en Rendimiento (26) y moderado en Buenas prácticas (50), frente a una Accesibilidad alta (98). | docs/img/lighthouse-original.png |
| 2 | Lighthouse reporta que datos almacenados en IndexedDB, extensiones y tiempos de espera al limpiar caché afectan el rendimiento de carga. | docs/img/lighthouse-original.png |
| 3 | Al realizar varias peticiones seguidas, el sitio activa una verificación anti-bot ("...es un humano..."). | docs/img/lighthouse-original.png |
| 4 | El DOM utiliza clases generadas dinámicamente con hash (Homestyles__SectionContainer-sc-...), características de CSS-in-JS / styled-components. | docs/img/elementos-estilos.png |
| 5 | El contenedor principal de la vista inicial se identifica como section nonce id="application:home-page" junto con múltiples script en el body. | docs/img/elementos-estilos.png |
| 6 | Se aplica un reinicio global en CSS (margin: 0px; padding: 0px; box-sizing: border-box;) y -webkit-tap-highlight-color: transparent para interacción táctil. | docs/img/elementos-estilos.png |
| 7 | Toda la interfaz emplea la familia tipográfica "TT Commons Pro". | docs/img/elementos-estilos.png |
| 8 | El encabezado superior combina selector de dirección ("Enviar a Caracas"), barra de búsqueda ("Buscar locales") y acceso para comercios ("Registra tu negocio"). | docs/img/elementos-estilos.png |
| 9 | El catálogo organiza accesos por categorías (Farmacias, Kioscos, Tiendas, Mascotas) y tarjetas de locales con calificación, tiempo estimado y costo de envío. | docs/img/elementos-estilos.png |
| 10 | La consola del navegador registra múltiples errores y advertencias durante la carga y ejecución del sitio. | docs/img/elementos-estilos.png |


## 7. Tres mejoras que hice en mi versión (H1.3)

1. Estructura HTML semántica y limpia: reemplazar contenedores genéricos y clases con hashes dinámicos por etiquetas semánticas claras y nombres de clases legibles.
2. Optimización del rendimiento de carga: evitar scripts pesados innecesarios en la carga inicial para mejorar el puntaje de Rendimiento respecto al 26 obtenido en el sitio original.
3. Consola sin errores ni advertencias: mantener una ejecución limpia sin los errores y advertencias que presenta el sitio original durante la carga.

2.
3.
