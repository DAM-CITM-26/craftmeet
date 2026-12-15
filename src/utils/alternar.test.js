import { describe, it, expect } from 'vitest';
import { alternar } from './alternar.js';

describe('alternar', () => {
    it('añade el elemento si no estaba en la lista', () => {
        expect(alternar(['Cerámica'], 'Costura')).toEqual(['Cerámica', 'Costura']);
    });

    it('quita el elemento si ya estaba en la lista', () => {
        expect(alternar(['Cerámica', 'Costura'], 'Cerámica')).toEqual(['Costura']);
    });

    it('con la lista vacía añade el elemento', () => {
        expect(alternar([], 'Cerámica')).toEqual(['Cerámica']);
    });
    
     it('no modifica la lista original', () => {
        const original = ['Cerámica'];
        alternar(original, 'Costura');
        expect(original).toEqual(['Cerámica']);
    });
});