import { Outlet, useLocation } from 'react-router-dom';
import { Navegacion } from './Navegacion.jsx';
import { seccionActual } from '../utils/seccionActual.js';
import cabecera from '../assets/header.png';

export function Layout() {
    const { pathname } = useLocation();

    return (
        <>
            <header
                className="cabecera"
                style={{ padding: 0, background: 'var(--color-primario)', overflow: 'hidden' }}
            >
                <img
                    src={cabecera}
                    alt="CraftMeet"
                    style={{ height: 56, width: 'auto', maxWidth: 'none', flexShrink: 0 }}
                />
                <h1 id="titulo" className="oculto">{seccionActual(pathname)}</h1>
            </header>
            <main id="app">
                <Outlet />
            </main>
            <Navegacion />
        </>
    );
}