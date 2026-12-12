import { useContext } from 'react';
import { craftmeetContext } from '../context/craftmeetContext.js';

export function useReservar() {
    const { reservar } = useContext(craftmeetContext);

    return reservar;
}