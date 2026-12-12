export function Aviso({ texto }) {
    return (
        <div role="status">
            {texto && <p className="aviso">{texto}</p>}
        </div>
    );
}