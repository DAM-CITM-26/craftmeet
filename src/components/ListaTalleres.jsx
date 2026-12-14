import { TarjetaTaller } from './TarjetaTaller.jsx';
import { Vacio } from './Vacio.jsx';
import estilos from './ListaTalleres.module.css';

export function ListaTalleres({ talleres, misReservas, vacio }) {
    if (talleres.length === 0) return <Vacio icono="🔍" texto={vacio} />;
    return (
        <div className={estilos.rejilla}>
            {talleres.map((taller) => (
                <TarjetaTaller key={taller.id} taller={taller} misReservas={misReservas} />
            ))}
        </div>
    );
}