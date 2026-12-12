import { useContext } from 'react';
import { craftmeetContext } from '../context/craftmeetContext.js';

export function useGuardados() {
    const { guardados, alternarGuardado } = useContext(craftmeetContext);

    const estaGuardado = (idTaller) => guardados.includes(idTaller);

    return { guardados, alternarGuardado, estaGuardado };
}