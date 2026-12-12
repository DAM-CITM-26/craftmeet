import { useContext } from 'react';
import { craftmeetContext } from '../context/craftmeetContext.js';

export function useMisReservas() {
    const { misReservas } = useContext(craftmeetContext);

    return misReservas;
}