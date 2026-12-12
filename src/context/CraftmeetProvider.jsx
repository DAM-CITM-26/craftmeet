import { craftmeetContext } from './craftmeetContext.js';
import { useGuardadosYReservas } from '../hooks/useGuardadosYReservas.js';

export function CraftmeetProvider({ children }) {
    const estado = useGuardadosYReservas();

    return <craftmeetContext.Provider value={estado}>{children}</craftmeetContext.Provider>;
}