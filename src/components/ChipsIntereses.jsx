import estilos from './Chips.module.css';

export function ChipsIntereses({ intereses, elegidos, onAlternar }) {
    return (
        <div className={estilos.chips}>
            {intereses.map((interes) => (
                <button
                    key={interes}
                    type="button"
                    className={`${estilos.chip} ${elegidos.includes(interes) ? estilos.activo : ''}`}
                    aria-pressed={elegidos.includes(interes)}
                    onClick={() => onAlternar(interes)}
                >
                    {interes}
                </button>
            ))}
        </div>
    );
}