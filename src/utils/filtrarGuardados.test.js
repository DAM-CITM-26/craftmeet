import { describe, it, expect } from 'vitest';
import { filtrarGuardados } from './filtrarGuardados.js';

const talleres = [
    { id: 1, titulo: 'Cerámica' },
    { id: 2, titulo: 'Costura' },
    { id: 3, titulo: 'Joyería' },
];

describe('filtrarGuardados', () => {
    it('devuelve solo los talleres guardados', () => {
        expect(filtrarGuardados(talleres, [1, 3])).toEqual([talleres[0], talleres[2]]);
    });

    it('devuelve una lista vacía si no hay ningún guardado', () => {
        expect(filtrarGuardados(talleres, [])).toEqual([]);
    });
});