# Craftmeet
¿Te gustaría conocer nuevas amistades a partir de talleres creativos? Craftmeet es una aplicación para poder conectar con usuarios cuyos hobbies son similares a los tuyos; reserva y guarda tu taller favorito. ¡Puede que tu próxima amistad esté a punto de empezar!

## Equipo
- Emma Casassas (@emmacasvil)
- Xènia Jordán (@Xeniaa007)
- Marina Rodríguez (@marinuugh)

## Cómo arrancarla
npm install
npm run dev

## Enlaces
- Trello: https://trello.com/b/IeeMvVPz/dam-t3-marina-emma-y-xenia 
- Referencia: https://dam-citm-26.github.io/referencias/craftmeet/ 

## Rutas
| Ruta | Pantalla |
| --- | --- |
| `/` | Para ti |
| `/buscar` | Buscar |
| `/guardados` | Guardados |
| `/taller/:id` | Ficha del taller |
| `*` | No encontrada |

Reservar no es una ruta: es un panel que se abre sobre la ficha del taller.

## Pruebas
Las pruebas están junto a la función que prueban, en `src/utils/`, y cada una cubre un caso normal y al menos un caso límite.

| Función               | Fichero de prueba                     | Autora |
| ----------------------| --------------------------------------| -------|
| `filtrarGuardados`    | `src/utils/filtrarGuardados.test.js`  | Marina |
| `limitarPlazas`       | `src/utils/limitarPlazas.test.js`     | Emma   |
| `alternar`            | `src/utils/alternar.test.js`          | Xènia  |


## Carpetas
- `src/components`: componentes reutilizables, cada uno con su `.module.css` si tiene estilos propios
- `src/pages`: una pantalla por fichero
- `src/context`: Context y Provider de guardados y reservas
- `src/hooks`: hooks propios (estado, `localStorage`, carga de talleres)
- `src/data`: acceso a la API del museo
- `src/utils`: funciones puras, con sus pruebas `.test.js`
- `src/assets`: logo e iconos de la navegación
- `public`: manifiesto e iconos de la app instalable
- `docs`: `datos.md` (modelo de datos), `componentes.md` (componentes) y `rutas.md` (rutas)
