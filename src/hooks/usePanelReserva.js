import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { limitarPlazas } from '../utils/limitarPlazas.js';
import { useReservar } from './useReservar.js';
import { useAviso } from './useAviso.js';

export function usePanelReserva(idTaller, libres) {
    const navigate = useNavigate();
    const reservar = useReservar();
    const { mostrarAviso } = useAviso();

    const [abierto, setAbierto] = useState(false);
    const [pedidas, setPedidas] = useState(1);

    const plazas = limitarPlazas(pedidas, libres);
    const puedeRestar = plazas > 1;
    const puedeSumar = plazas < libres;

    const abrir = () => {
        setPedidas(1);
        setAbierto(true);
    };
    const cerrar = () => setAbierto(false);
    const sumar = () => setPedidas((prev) => limitarPlazas(prev + 1, libres));
    const restar = () => setPedidas((prev) => limitarPlazas(prev - 1, libres));

    const confirmar = () => {
        reservar(idTaller, plazas);
        mostrarAviso('¡Reserva confirmada!');
        navigate('/');
    };

    return { abierto, plazas, puedeSumar, puedeRestar, abrir, cerrar, sumar, restar, confirmar };
}
