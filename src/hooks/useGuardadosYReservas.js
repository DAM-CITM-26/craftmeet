import { alternar } from '../utils/alternar.js';
import { useAlmacenado } from './useAlmacenado.js';
import { useTextoTemporal } from './useTextoTemporal.js';

export function useGuardadosYReservas() {
    const [guardados, setGuardados] = useAlmacenado('craftmeet-guardados', []);
    const [misReservas, setMisReservas] = useAlmacenado('craftmeet-reservas', []);
    const [aviso, mostrarAviso] = useTextoTemporal();

    const alternarGuardado = (idTaller) => {
        setGuardados((prev) => alternar(prev, idTaller));
    };

    const reservar = (idTaller, plazas) => {
        setMisReservas((prev) => [...prev, { tallerId: idTaller, plazas }]);
    };

    return { guardados, alternarGuardado, misReservas, reservar, aviso, mostrarAviso };
}