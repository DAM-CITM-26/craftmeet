import { describe, it, expect } from 'vitest';
import { limitarPlazas } from './limitarPlazas.js';

describe('limitarPlazas', () => {
    it('deja las plazas como están si no superan las libres', () => {
        expect(limitarPlazas(2, 5)).toBe(2);
    });

    it('no permite pedir más plazas de las que quedan libres', () => {
        expect(limitarPlazas(8, 5)).toBe(5);
    });

    it('no baja de una plaza', () => {
        expect(limitarPlazas(0, 5)).toBe(1);
    });

    it('devuelve 0 si no queda ninguna plaza libre', () => {
        expect(limitarPlazas(3, 0)).toBe(0);
    });
});