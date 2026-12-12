export function limitarPlazas(plazas, libres) {
    if (libres < 1) return 0
    return Math.max(1, Math.min(plazas, libres))
}