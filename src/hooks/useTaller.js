
import { useState, useEffect } from 'react';
import { obtenerTaller } from '../data/api.js';

export function useTaller(id) {
    const [taller, setTaller] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);
    const [intento, setIntento] = useState(0);

    useEffect(() => {
        let cancelado = false;

        async function cargar() {
            setCargando(true);
            setError(null);
            try {
                const dato = await obtenerTaller(id);
                if (!cancelado) setTaller(dato);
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
    }, [id, intento]);

    const reintentar = () => setIntento((prev) => prev + 1);

    return { taller, cargando, error, reintentar };
}

