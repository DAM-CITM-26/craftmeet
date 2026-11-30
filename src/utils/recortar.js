export function recortar(texto, max) {
    const limpio = texto ?? '';
    return limpio.length > max ? `${limpio.slice(0, max).trimEnd()}…` : limpio;
}