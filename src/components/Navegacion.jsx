import { NavLink } from 'react-router-dom';
import { Icono } from './Icono.jsx';
import estilos from './Navegacion.module.css';

const PANTALLAS = [
    { to: '/', icono: 'inicio', texto: 'Para ti' },
    { to: '/buscar', icono: 'buscar', texto: 'Buscar' },
    { to: '/guardados', icono: 'guardados', texto: 'Guardados' },
];

const claseActiva = ({ isActive }) => (isActive ? estilos.activa : '');

export function Navegacion() {
    return (
        <nav className={estilos.pestanas} aria-label="Secciones">
            {PANTALLAS.map(({ to, icono, texto }) => (
                <NavLink key={to} to={to} end={to === '/'} className={claseActiva}>
                    <Icono nombre={icono} />
                    {texto}
                </NavLink>
            ))}
        </nav>
    );
}