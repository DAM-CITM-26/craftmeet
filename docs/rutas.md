## Rutas de Craftmeet


Router

La app usa HashRouter de react-router-dom. Las direcciones llevan # (por ejemplo, https://dam-citm-26.github.io/craftmeet/#/buscar).

Por qué HashRouter: la app está publicada en GitHub Pages, que no puede redirigir una dirección como /buscar a index.html. Con BrowserRouter,
recargar la página en /buscar daría un error 404. Con HashRouter, la parte después de # la gestiona el navegador y la carga funciona.


Tabla de rutas
| Ruta               | Pantalla         | Fichero                     | Datos que recibe             | Pestaña activa |
|--------------------|------------------|-----------------------------|------------------------------|----------------|
| /                  | Para ti          | src/pages/ParaTi.jsx        | talleres, intereses          | Para ti        |
| /buscar            | Buscar           | src/pages/Buscar.jsx        | talleres, intereses          | Buscar         |
| /guardados         | Guardados        | src/pages/Guardados.jsx     | talleres                     | Guardados      |
| /taller/:id        | Ficha del taller | src/pages/Taller.jsx        | talleres y el id de la URL   | Ninguna        |
| * (cualquier otra) | No encontrado    | src/pages/NoEncontrada.jsx  | —                            | Ninguna        |


Todas las rutas cuelgan de Layout (src/components/Layout.jsx), que pinta la cabecera con el logo, la zona de contenido (Outlet), la barra de pestañas (Navegacion) y el aviso (Aviso).


Cómo se llega a cada pantalla

--> Para ti, Buscar y Guardados: desde la barra de pestañas de abajo (NavLink).
--> Ficha (/taller/:id): pulsando una tarjeta de taller (Link). No tiene pestaña propia. Su botón "Volver" usa navigate(-1) para regresar a la pantalla anterior.
--> No encontrado: al escribir una dirección que no existe, o un :id de taller que la API no reconoce (404).


Detalles de cada ruta

--> /taller/:id: el id se lee con useParams y llega como texto. Para compararlo con el id del taller se convierte a texto (String(taller.id) === id). La ficha busca primero en la lista ya cargada y, si el taller no está, lo pide a la API (useTaller).
--> Reservar no es una ruta: es un panel (PanelReserva) que se abre dentro de la ficha. Al confirmar, la app vuelve a / y muestra el aviso "¡Reserva confirmada!".
--> Carga y error: Para ti, Buscar y Guardados están envueltas en Carga, que muestra"Cargando talleres…" o un error con el botón "Reintentar". La ficha gestiona su propia carga.
--> Título de sección: Layout pinta un h1 oculto con el nombre de la sección, calculado con seccionActual(pathname).
