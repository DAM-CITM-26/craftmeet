import { useContext } from 'react';
import { craftmeetContext } from '../context/craftmeetContext.js';

export function useGuardados() {
    const { guardados, alternarGuardado } = useContext(craftmeetContext);

    return { guardados, alternarGuardado };
}