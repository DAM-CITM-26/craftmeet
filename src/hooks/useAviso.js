import { useContext } from 'react';
import { craftmeetContext } from '../context/craftmeetContext.js';

export function useAviso() {
    const { aviso, mostrarAviso } = useContext(craftmeetContext);

    return { aviso, mostrarAviso };
}