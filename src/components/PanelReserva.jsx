import { totalReserva } from '../utils/totalReserva.js';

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
            <div className="fondo" onClick={onCancelar} aria-hidden="true" />
            <div className="panel stack" role="dialog" aria-modal="true" aria-labelledby="titulo-reserva">
                <h2 id="titulo-reserva">Reservar: {titulo}</h2>
                <div className="cantidad">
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
