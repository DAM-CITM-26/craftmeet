## CRAFTMEET - Modelo de Datos 
## Entidad: Taller

| Campo       | Tipo                | Ejemplo                                 |
|-------------|---------------------|-----------------------------------------|
| id          | Number              | 1                                       |
| titulo      | String              | "Torno de cerámica para principiantes"  |
| categoria   | String              | "Cerámica"                              |
| fecha       | String (YYYY-MM-DD) | "2026-11-23"                            |
| hora        | String (HH:MM)      | "18:00"                                 |
| lugar       | String              | "Gràcia"                                |
| precio      | Number              | 35                                      |
| aforo       | Number              | 8                                       |
| reservas    | Number              | 6                                       |
| intereses   | Array de Strings    | ["Cerámica"]                            |
| descripcion | String              | "Tus primeras piezas en el torno..."    |


## Entidad: Interés 

| Tipo                | Ejemplo                                 |
|---------------------|-----------------------------------------|
| Array de strings    | [ "Cerámica", "Costura", "Pintura"]     |


## Entidad: Guardados (lo que guarda el usuario)
Una lista con los `id` de los talleres guardados. Un taller no puede aparecer dos veces.

| Campo      | Tipo                              | Ejemplo            |
|------------|-----------------------------------|--------------------|
| (la lista) | Array de Number (ids de talleres) | `[137298, 155665]` |

Se guarda en `localStorage` con la clave `craftmeet-guardados` como texto JSON.

## Entidad: Reserva (lo que reserva el usuario)

| Campo    | Tipo   | Ejemplo  |
|----------|--------|----------|
| tallerId | Number | `137298` |
| plazas   | Number | `2`      |

Se guarda en `localStorage` con la clave `craftmeet-reservas` como una lista de reservas.