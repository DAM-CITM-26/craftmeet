import { useGuardados } from '../hooks/useGuardados.js';
import { useMisReservas } from '../hooks/useMisReservas.js';
import { filtrarGuardados } from '../utils/filtrarGuardados.js';
import { ListaTalleres } from '../components/ListaTalleres.jsx';

export default function Guardados({ talleres }) {
    const { guardados } = useGuardados();
    const misReservas = useMisReservas();

    const talleresGuardados = filtrarGuardados(talleres, guardados);

    return (
        <section className="seccion stack">
            <h2>Tus talleres guardados</h2>
            <p className="card-meta">{talleresGuardados.length} talleres</p>
            <ListaTalleres
                talleres={talleresGuardados}
                misReservas={misReservas}
                vacio="Todavía no has guardado ningún taller. Pulsa el botón de 'Guardar' en la ficha de uno."
            />
        </section>
    );
}