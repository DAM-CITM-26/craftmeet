export function alternar(lista, elemento) {
    if (lista.includes(elemento)) return lista.filter((otro) => otro !== elemento);
    return [...lista, elemento];
}