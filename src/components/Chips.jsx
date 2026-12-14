import estilos from './Chips.module.css';

export function Chips({ nombre, opciones, valor, onCambiar }) {
    return (
        <div className={estilos.chips} role="group" aria-label={nombre}>
            {opciones.map((opcion) => (
                <button
                    key={opcion}
                    type="button"
                    className={`${estilos.chip} ${opcion === valor ? estilos.activo : ''}`}
                    aria-pressed={opcion === valor}
                    onClick={() => onCambiar(opcion)}
                >
                    {opcion}
                </button>
            ))}
        </div>
    );
}