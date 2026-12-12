import { alternar } from '../utils/alternar.js';
import { useAlmacenado } from './useAlmacenado.js';

export function useGuardadosYReservas() {
    const [guardados, setGuardados] = useAlmacenado('craftmeet-guardados', []);
    const [misReservas] = useAlmacenado('craftmeet-reservas', []);

    const alternarGuardado = (idTaller) => {
        setGuardados((prev) => alternar(prev, idTaller));
    };

    return { guardados, alternarGuardado, misReservas };
}