import { totalReserva } from '../utils/totalReserva.js';
import estilos from './PanelReserva.module.css';

export function PanelReserva({
    titulo,
    precio,
    plazas,
    puedeSumar,
    puedeRestar,
    onSumar,
    onRestar,
    onConfirmar,
    onCancelar,
}) {
    return (
        <>
            <div className={estilos.fondo} onClick={onCancelar} aria-hidden="true" />
            <div className={`${estilos.panel} stack`} role="dialog" aria-modal="true" aria-labelledby="titulo-reserva">
                <h2 id="titulo-reserva">Reservar: {titulo}</h2>
                <div className={estilos.cantidad}>
                    <span>Plazas</span>
                    <button type="button" aria-label="Quitar una plaza" onClick={onRestar} disabled={!puedeRestar}>
                        −
                    </button>
                    <output>{plazas}</output>
                    <button type="button" aria-label="Añadir una plaza" onClick={onSumar} disabled={!puedeSumar}>
                        +
                    </button>
                </div>
                <p>
                    Total: <b>{totalReserva(precio, plazas)} €</b>
                </p>
                <div className="row">
                    <button type="button" className="btn" onClick={onConfirmar}>
                        Confirmar reserva
                    </button>
                    <button type="button" className="btn btn-secundario" onClick={onCancelar}>
                        Cancelar
                    </button>
                </div>
            </div>
        </>
    );
}