const EMOJI_CATEGORIA = {
    Cerámica: '🏺',
    Costura: '🧵',
    Pintura: '🎨',
    Joyería: '💍',
    Macramé: '🪢',
    Papel: '📜'
};

const OTROS = '✨';


export function Portada({ taller }) {
    return (
        <div className="portada" style={{ background: 'var(--color-acento)' }} aria-hidden="true">
            {taller.imagen ? (
                <img
                    src={taller.imagen}
                    alt=""
                    loading="lazy"
                    style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover' }}
                />
            ) : (
                EMOJI_CATEGORIA[taller.categoria] ?? EMOJI_POR_DEFECTO
            )}
        </div>
    );
}

