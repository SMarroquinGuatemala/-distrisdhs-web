# Sitio promocional de ruta-sdhs

Página de presentación (landing page) del sistema de distribución, inventario y envíos. Es HTML, CSS y JavaScript sin dependencias, sin compilación, sin CDN y sin fuentes externas.

## Archivos

| Archivo | Contenido |
|---|---|
| `index.html` | Todo el contenido y las secciones |
| `estilos.css` | Estilos, modo claro y oscuro, diseño responsivo |
| `sitio.js` | Menú, animaciones, validación del formulario y enlaces de correo y WhatsApp |
| `img/logo.svg`, `img/favicon.svg` | Logo e ícono de la pestaña |
| `img/ilustracion-ruta.svg`, `img/ilustracion-bodega.svg` | Ilustraciones |

## Cómo abrirlo

Haga doble clic en `index.html`. No necesita servidor.

## Cómo publicarlo

**Cualquier hosting estático:** suba el contenido de la carpeta `sitio-promocional` (los cuatro archivos y `img/`) a la raíz del sitio.

**Subcarpeta de SmarterASP.NET:**

1. Conéctese por FTP o por el administrador de archivos del panel.
2. Cree una carpeta, por ejemplo `promo`, dentro de la carpeta del sitio (normalmente `wwwroot`).
3. Suba ahí `index.html`, `estilos.css`, `sitio.js` y la carpeta `img/`.
4. Abra `https://su-dominio/promo/`.

Todas las rutas son relativas, así que funciona en cualquier carpeta. Si la subcarpeta está dentro del sitio donde corre la aplicación ASP.NET, revise que la aplicación no tome esa ruta (la aplicación usa `MapFallbackToFile("index.html")`, pero un archivo físico existente tiene prioridad sobre ese respaldo). Pruebe la dirección después de subirla.

## Qué personalizar

1. **Nombre del producto.** El nombre es "ruta-sdhs" y los derechos son de SDHS Software Development and Hardware Solutions. Para cambiar el nombre, busque y reemplace ese texto en `index.html` (título, descripciones, logo, pie, `aria-label`) y cambie la constante `NOMBRE_PRODUCTO` al inicio de `sitio.js`. También está en `img/logo.svg` (etiqueta `<title>`).
2. **Datos de contacto.** Al inicio de `sitio.js`:
   - `CORREO_VENTAS`: `smailymarroquin@contasdhs.com`.
   - `WHATSAPP_NUMERO`: `50240503132` (+502 4050 3132). Si cambia, actualice también la línea de contacto directo en `index.html`. Use el código de país y el número, sin `+`, espacios ni guiones.
3. **Lema.** Está en el `<h1>` de la portada y en la etiqueta `og:title` de `index.html`.
4. **Precios.** No se publican. La sección "Implementación" dice "Cotice según el número de usuarios".
5. **Colores.** Variables al inicio de `estilos.css` (`--acento` y relacionadas, con su versión para modo oscuro).
6. **Imagen para redes sociales.** No se incluye `og:image`, porque Facebook y WhatsApp no aceptan SVG. Si la quiere, agregue una imagen PNG o JPG de 1200 × 630 y la etiqueta `<meta property="og:image" content="URL completa">`. Agregue también `og:url` con la dirección final.
7. **Maqueta de la portada.** Usa datos de ejemplo (clientes y montos ficticios). No son cifras reales.

## Cómo funciona el formulario

El formulario valida los campos en el navegador y arma dos enlaces: uno `mailto:` y otro de WhatsApp (`https://wa.me/...`). La persona elige cuál usar y se abre su aplicación con el mensaje escrito. No se envía ni se guarda nada en ningún servidor.
