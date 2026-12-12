import { useParams, useNavigate } from 'react-router-dom';
import { useTaller } from '../hooks/useTaller.js';
import { useMisReservas } from '../hooks/useMisReservas.js';
import { useGuardados } from '../hooks/useGuardados.js';
import { usePanelReserva } from '../hooks/usePanelReserva.js'; // NUEVO
import { plazasLibres } from '../utils/plazasLibres.js';
import { fechaCorta } from '../utils/fechaCorta.js';
import { esNoEncontrado } from '../utils/esNoEncontrado.js';
import { Carga } from '../components/Carga.jsx';
import { Portada } from '../components/Portada.jsx';
import { EtiquetaPlazas } from '../components/EtiquetaPlazas.jsx';
import { PanelReserva } from '../components/PanelReserva.jsx'; // NUEVO
import NoEncontrada from './NoEncontrada.jsx';

export default function Taller({ talleres }) {
    const { id } = useParams();
    const navigate = useNavigate();
    const { taller, cargando, error, reintentar } = useTaller(id, talleres);
    const misReservas = useMisReservas();
    const { alternarGuardado, estaGuardado } = useGuardados();
    const libres = taller ? plazasLibres(taller, misReservas) : 0; 
    const panel = usePanelReserva(taller?.id, libres);

    if (esNoEncontrado(error)) return <NoEncontrada />;
    return (
        <Carga cargando={cargando} error={error} onReintentar={reintentar}>
            {taller && (
                <article className="stack">
                    <button type="button" className="btn btn-secundario" onClick={() => navigate(-1)}>
                        Volver
                    </button>
                    <h2>{taller.titulo}</h2>
                    <Portada taller={taller} />
                    <div className="row">
                        <EtiquetaPlazas libres={libres} />
                        <span className="tag">{taller.categoria}</span>
                    </div>
                    <p>{taller.descripcion}</p>
                    <p className="card-meta">
                        {fechaCorta(taller.fecha)} · {taller.hora} · {taller.lugar} · <b>{taller.precio} €</b>
                    </p>
                    <div className="row">
                        <button type="button" className="btn" disabled={libres <= 0} onClick={panel.abrir}>
                            Reservar plaza
                        </button>
                        <button
                            type="button"
                            className="btn btn-secundario"
                            aria-pressed={estaGuardado(taller.id)}
                            onClick={() => alternarGuardado(taller.id)}
                        >
                            {estaGuardado(taller.id) ? '♥' : '♡'} Guardar
                        </button>
                    </div>
                    {panel.abierto && (
                        <PanelReserva
                            titulo={taller.titulo}
                            precio={taller.precio}
                            plazas={panel.plazas}
                            puedeSumar={panel.puedeSumar}
                            puedeRestar={panel.puedeRestar}
                            onSumar={panel.sumar}
                            onRestar={panel.restar}
                            onConfirmar={panel.confirmar}
                            onCancelar={panel.cerrar}
                        />
                    )}
                </article>
            )}
        </Carga>
    );
}
