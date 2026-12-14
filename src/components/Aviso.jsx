import estilos from './Aviso.module.css';

export function Aviso({ texto }) {
    return (
        <div role="status">
            {texto && <p className={estilos.aviso}>{texto}</p>}
        </div>
    );
}