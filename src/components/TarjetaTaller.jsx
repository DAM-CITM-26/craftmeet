import { recortar } from '../utils/recortar.js';
import { Link } from 'react-router-dom';
import { Portada } from './Portada.jsx';
import { EtiquetaPlazas } from './EtiquetaPlazas.jsx';
import { fechaCorta } from '../utils/fechaCorta.js';
import { plazasLibres } from '../utils/plazasLibres.js';
import estilos from './TarjetaTaller.module.css';

export function TarjetaTaller({ taller, misReservas }) {
    return (
        <Link className={estilos.tarjeta} to={`/taller/${taller.id}`}>
            <Portada taller={taller} />
            <div className={estilos.cuerpo}>
                <h3 title={taller.titulo}>{recortar(taller.titulo, 40)}</h3>
                <p className="card-meta">
                    {fechaCorta(taller.fecha)} · {taller.hora} · {taller.lugar}
                </p>
                <div className="row">
                    <b>{taller.precio} €</b>
                    <EtiquetaPlazas libres={plazasLibres(taller, misReservas)} />
                </div>
            </div>
        </Link>
    );
}