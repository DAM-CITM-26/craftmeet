import { useParams, useNavigate } from 'react-router-dom';
import { useGuardados } from '../hooks/useGuardados.js';
import { useTaller } from '../hooks/useTaller.js';
import { useMisReservas } from '../hooks/useMisReservas.js';
import { plazasLibres } from '../utils/plazasLibres.js';
import { fechaCorta } from '../utils/fechaCorta.js';
import { Carga } from '../components/Carga.jsx';
import { Portada } from '../components/Portada.jsx';
import { EtiquetaPlazas } from '../components/EtiquetaPlazas.jsx';
import { esNoEncontrado } from '../utils/esNoEncontrado.js';
import NoEncontrada from './NoEncontrada.jsx';


export default function Taller({ talleres }) {
    const { id } = useParams();
    const navigate = useNavigate();
    const { taller, cargando, error, reintentar } = useTaller(id, talleres);    
    const misReservas = useMisReservas();
    const { alternarGuardado, estaGuardado } = useGuardados();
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
                        <EtiquetaPlazas libres={plazasLibres(taller, misReservas)} />
                        <span className="tag">{taller.categoria}</span>
                    </div>
                    <p>{taller.descripcion}</p>
                    <p className="card-meta">
                        {fechaCorta(taller.fecha)} · {taller.hora} · {taller.lugar} · <b>{taller.precio} €</b>
                    </p>
                    <div className="row">
                        <button type="button" className="btn" disabled>Reservar plaza</button>
                    <button type="button" className="btn btn-secundario" aria-pressed={estaGuardado(taller.id)}
                    onClick={() => alternarGuardado(taller.id)} >
                    {estaGuardado(taller.id) ? '♥' : '♡'} Guardar
                    </button>                    
                    </div>
                </article>
            )}
        </Carga>
    );
}

