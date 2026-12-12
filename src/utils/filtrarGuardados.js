export function filtrarGuardados(talleres, guardados) {
    return talleres.filter((taller) => guardados.includes(taller.id))
}