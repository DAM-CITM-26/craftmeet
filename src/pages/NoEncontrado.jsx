
import { Link } from 'react-router-dom';

export default function NoEncontrada() {
    return (
        <section className="seccion stack">
            <h2>No encontrado</h2>
            <p>Esta dirección no existe.</p>
            <Link className="btn enlace-btn" to="/">
                Volver
            </Link>
        </section>
    );
}


