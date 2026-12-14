import estilos from './Portada.module.css';

const EMOJI_CATEGORIA = {
    Cerámica: '🏺',
    Costura: '🧵',
    Pintura: '🎨',
    Joyería: '💍',
    Macramé: '🪢',
    Papel: '📜',
};

const EMOJI_POR_DEFECTO = '✨';

export function Portada({ taller }) {
    return (
        <div className={estilos.portada} aria-hidden="true">
            {taller.imagen ? (
                <img className={estilos.imagen} src={taller.imagen} alt="" loading="lazy" />
            ) : (
                EMOJI_CATEGORIA[taller.categoria] ?? EMOJI_POR_DEFECTO
            )}
        </div>
    );
}