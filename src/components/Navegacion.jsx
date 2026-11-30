import { NavLink } from 'react-router-dom';
import { Icono } from './Icono.jsx';

const PANTALLAS = [
    { to: '/', icono: 'inicio', texto: 'Para ti' },
    { to: '/buscar', icono: 'buscar', texto: 'Buscar' },
    { to: '/guardados', icono: 'guardados', texto: 'Guardados' },
];

const claseActiva = ({ isActive }) => (isActive ? 'activa' : '');

export function Navegacion() {
    return (
        <nav className="pestanas" aria-label="Secciones">
            {PANTALLAS.map(({ to, icono, texto }) => (
                <NavLink key={to} to={to} end={to === '/'} className={claseActiva}>
                    <Icono nombre={icono} />
                    {texto}
                </NavLink>
            ))}
        </nav>
    );
}