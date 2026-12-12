export function agregarReserva(reservas, tallerId, plazas) {
    const existe = reservas.some((reserva) => reserva.tallerId === tallerId)
    if (!existe) return [...reservas, { tallerId, plazas }]

    return reservas.map((reserva) =>
        reserva.tallerId === tallerId ? { ...reserva, plazas: reserva.plazas + plazas } : reserva,
    )
}