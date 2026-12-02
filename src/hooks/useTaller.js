import { useState, useEffect } from 'react';
import { obtenerTaller } from '../data/api.js';

export function useTaller(id, talleres = []) {
    const enLista = talleres.find((taller) => String(taller.id) === id);

    const [pedido, setPedido] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);
    const [intento, setIntento] = useState(0);

    useEffect(() => {
        if (enLista) return;

        let cancelado = false;

        async function cargar() {
            setCargando(true);
            setError(null);
            try {
                const dato = await obtenerTaller(id);
                if (!cancelado) setPedido(dato);
            } catch (e) {
                if (!cancelado) setError(e);
            } finally {
                if (!cancelado) setCargando(false);
            }
        }

        cargar();

        return () => {
            cancelado = true;
        };
    }, [id, intento, enLista]);

    const reintentar = () => setIntento((prev) => prev + 1);

    if (enLista) return { taller: enLista, cargando: false, error: null, reintentar };
    return { taller: pedido, cargando, error, reintentar };
}