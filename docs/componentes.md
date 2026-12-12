| En la referencia (js/componentes.js)                                     | En React                               | Nivel     |
|--------------------------------------------------------------------------|----------------------------------------|-----------|
| EtiquetaPlazas({ libres })                                               | src/components/EtiquetaPlazas.jsx      | Átomo     |
| Portada({ taller })                                                      | src/components/Portada.jsx             | Átomo     |
| TarjetaTaller({ taller, misReservas })                                   | src/components/TarjetaTaller.jsx       | Molécula  |
| ChipsIntereses({ intereses, elegidos })                                  | src/components/ChipsIntereses.jsx      | Molécula  |
| ListaTalleres({ talleres, misReservas, vacio })                          | src/components/ListaTalleres.jsx       | Organismo |
| ParaTi({ talleres, intereses })                                          | src/pages/ParaTi.jsx                   | Pantalla  |
| Buscar({ talleres, intereses })                                          | src/pages/Buscar.jsx                   | Pantalla  |
| Taller({ talleres }) (ficha con corazón de guardar y panel de reserva)   | src/pages/Taller.jsx                   | Pantalla  |
| Guardados()                                                              | src/pages/Guardados.jsx                | Pantalla  |
| Vacio({ icono, texto })                                                  | src/components/Vacio.jsx               | Átomo     |
| Chips({ nombre, opciones, valor })                                       | src/components/Chips.jsx               | Molécula  |
| NoEncontrado()                                                           | src/pages/NoEncontrado.jsx             | Pantalla  |
| datos.js (js/datos.js)                                                   | src/data/api.js                        | Datos     |
| elegidos (estado.interesesElegidos)                                      | src/hooks/useInteresesElegidos.js      | Estado    |
| alternarInteres (antes setInteresesElegidos)                             | src/hooks/useINteresesElegidos.js      | Estado    |
| guardados, reservas y aviso (estado compartido)                          | src/hooks/useGuardadosYReservas.js     | Estado    |
| filtrarPorIntereses(talleres, elegidos)                                  | src/utils/filtrarPorIntereses.js       | Lógica    |
| alternar(lista, elemento)                                                | src/utils/alternar.js                  | Lógica    |
| plazasLibres(taller, misReservas)                                        | src/utils/plazasLibres.js              | Lógica    |
| buscarTalleres(buscar, (talleres, { texto, categoria, precioMax }))      | src/utils/buscarTalleres.js            | Lógica    |
| fechaCorta(fecha)                                                        | src/utils/fechaCorta.js                | Lógica    |
| seccionActual(pathname)                                                  | src/utils/seccionActual.js             | Lógica    |
| Navegacion()                                                             | src/components/Navegacion.jsx          | Organismo |
| Layout() (cabecera con el logo + Outlet + Navegacion + Aviso)            | src/components/Layout.jsx              | Plantilla |
| Buscador({ valor, onCambiar })                                           | src/components/Buscador.jsx            | Molécula  |
| FiltroPrecio({ valor, onCambiar })                                       | src/components/FiltroPrecio.jsx        | Molécula  |
| texto, categoria y precioMax (estado del buscador)                       | src/hooks/useBuscador.js               | Estado    |
| Portada({ taller })                                                      | src/components/Portada.jsx             | Átomo     |
| Carga({ cargando, error, onReintentar, children })                       | src/components/Carga.jsx               | Organismo |
| quitarHtml(texto)                                                        | src/utils/quitarHtml.js                | Lógica    |
| datosDeTaller(id)                                                        | src/utils/datosSimulados.js            | Lógica    |
| esNoEncontrado(error)                                                    | src/utils/esNoEncontrado.js            | Lógica    |
| talleres, cargando y error (carga de la lista)                           | src/hooks/useTalleres.js               | Estado    |
| taller, cargando y error (carga de la ficha)                             | src/hooks/useFichaTaller.js            | Estado    |
| categoriaDeObra(type)                                                    | src/utils/categoriaDeObra.js           | Lógica    |
| Icono({Nombre})                                                          | src/components/Icono.jsx               | Átomo     |
| craftmeetContext                                                         | src/context/craftmeetContext.js        | Estado    |
| CraftmeetProvider({ children })                                          | src/context/CraftmeetProvider.jsx      | Plantilla |
| useAlmacenado(clave, valorInicial)                                       | src/hooks/useAlmacenado.js             | Estado    |
| guardados, reservas y aviso (estado compartido)                          | src/hooks/useGuardadosYReservas.js     | Estado    |
| useGuardados()                                                           | src/hooks/useGuardados.js              | Estado    |
| Guardados({ talleres })                                                  | src/pages/Guardados.jsx                | Pantalla  |
| filtrarGuardados(talleres, guardados)                                    | src/utils/filtrarGuardados.js          | Lógica    |
| Aviso({ texto })                                                         | src/components/Aviso.jsx               | Átomo     |
| PanelReserva({ titulo, precio, plazas, puedeSumar, puedeRestar, onSumar, onRestar, onConfirmar, onCancelar }) | src/components/PanelReserva.jsx | Organismo |
| plazas elegidas y panel abierto o cerrado, y confirmar                   | src/hooks/usePanelReserva.js           | Estado    |
| reservar (añade una reserva al Context)                                  | src/hooks/useReservar.js               | Estado    |
| aviso y mostrarAviso (el aviso vive en el Context)                       | src/hooks/useAviso.js                  | Estado    |
| texto que se borra solo al pasar unos segundos                           | src/hooks/useTextoTemporal.js          | Estado    |
| limitarPlazas(plazas, libres)                                            | src/utils/limitarPlazas.js             | Lógica    |
| totalReserva(precio, plazas)                                             | src/utils/totalReserva.js              | Lógica    | 