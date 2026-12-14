import estilos from './Icono.module.css';
import home from '../assets/home.png';
import homeHover from '../assets/home-hover.png';
import buscar from '../assets/buscar.png';
import buscarHover from '../assets/buscar-hover.png';
import guardado from '../assets/guardado.png';
import guardadoHover from '../assets/guardado-hover.png';

const IMAGENES = {
    inicio: { normal: home, hover: homeHover },
    buscar: { normal: buscar, hover: buscarHover },
    guardados: { normal: guardado, hover: guardadoHover },
};

export function Icono({ nombre }) {
    const { normal, hover } = IMAGENES[nombre];

    return (
        <span className={estilos.icono} aria-hidden="true">
            <img className={estilos.normal} src={normal} alt="" />
            <img className={estilos.hover} src={hover} alt="" />
        </span>
    );
}