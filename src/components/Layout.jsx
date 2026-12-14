import { Outlet, useLocation } from 'react-router-dom';
import { Navegacion } from './Navegacion.jsx';
import { seccionActual } from '../utils/seccionActual.js';
import cabecera from '../assets/header.png';
import { Aviso } from './Aviso.jsx';
import { useAviso } from '../hooks/useAviso.js';
import estilos from './Layout.module.css';

export function Layout() {
    const { pathname } = useLocation();
    const { aviso } = useAviso();

    return (
        <>
            <header className={estilos.cabecera}>
                <img
                    className={estilos.logo}
                    src={cabecera}
                    alt="CraftMeet"
                    width={1728}
                    height={149}
                />
                <h1 id="titulo" className="oculto">{seccionActual(pathname)}</h1>
            </header>
            <main id="app">
                <Outlet />
            </main>
            <Navegacion />
            <Aviso texto={aviso} />
        </>
    );
}