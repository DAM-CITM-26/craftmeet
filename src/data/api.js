import { categoriaDeObra } from '../utils/categoriaDeObra.js';
import { quitarHtml } from '../utils/quitarHtml.js';
import { datosDeTaller } from '../utils/datosSimulados.js';

const BASE = 'https://openaccess-api.clevelandart.org/api/artworks';
const TIPOS = ['Ceramic', 'Textile', 'Jewelry', 'Print', 'Painting'];

async function pedir(url) {
    const respuesta = await fetch(url);
    if (!respuesta.ok) {
        const error = new Error(`Error ${respuesta.status}`);
        error.status = respuesta.status;
        throw error;
    }
    return respuesta.json();
}

function adaptarTaller(taller) {
    const categoria = categoriaDeObra(taller);

    return {
        id: taller.id,
        titulo: taller.title,
        categoria,
        intereses: [categoria],
        imagen: taller.images?.web?.url ?? null,
        descripcion: quitarHtml(taller.description ?? taller.technique ?? ''),
        ...datosDeTaller(taller.id),
    };
}

export async function obtenerTalleres() {
    const respuestas = await Promise.all(
        TIPOS.map((tipo) => pedir(`${BASE}/?type=${tipo}&has_image=1&limit=9`)),
    );
    const talleres = respuestas.flatMap(({ data }) => data);
    const sinRepetidos = [...new Map(talleres.map((taller) => [taller.id, taller])).values()];
    return sinRepetidos.map(adaptarTaller);
}

export async function obtenerTaller(id) {
    const { data } = await pedir(`${BASE}/${id}?indent=1`);
    if (!data) {
        const error = new Error('No existe');
        error.status = 404;
        throw error;
    }
    return adaptarTaller(data);
}