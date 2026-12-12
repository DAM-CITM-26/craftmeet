import { useState, useEffect } from 'react';

export function useTextoTemporal(duracion = 3000) {
    const [texto, setTexto] = useState('');

    useEffect(() => {
        if (!texto) return;

        const temporizador = setTimeout(() => setTexto(''), duracion);

        return () => clearTimeout(temporizador);
    }, [texto, duracion]);

    return [texto, setTexto];
}