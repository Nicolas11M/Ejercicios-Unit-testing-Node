const {
  factorial,
  isPrime,
  clamp
} = require('../numberUtils');

describe('numberUtils', () => {

  describe('factorial()', () => {

    it('devuelve el factorial correcto', () => {
      expect(factorial(5)).toBe(120);
    });

    it('factorial de 0 devuelve 1', () => {
      expect(factorial(0)).toBe(1);
    });

    it('lanza RangeError para negativos', () => {
      expect(() => factorial(-5)).toThrow(RangeError);
    });

    it('lanza TypeError para decimales', () => {
      expect(() => factorial(3.5)).toThrow(TypeError);
    });

  });

  describe('isPrime()', () => {

    it('devuelve true para números primos', () => {
      expect(isPrime(7)).toBe(true);
      expect(isPrime(13)).toBe(true);
    });

    it('devuelve false para números no primos', () => {
      expect(isPrime(4)).toBe(false);
    });

    it('devuelve false para 0 y 1', () => {
      expect(isPrime(0)).toBe(false);
      expect(isPrime(1)).toBe(false);
    });

    it('devuelve false para negativos', () => {
      expect(isPrime(-7)).toBe(false);
    });

  });

  describe('clamp()', () => {

    it('devuelve el valor dentro del rango', () => {
      expect(clamp(5, 1, 10)).toBe(5);
    });

    it('devuelve min si el valor es menor', () => {
      expect(clamp(-5, 1, 10)).toBe(1);
    });

    it('devuelve max si el valor es mayor', () => {
      expect(clamp(20, 1, 10)).toBe(10);
    });

    it('funciona en los límites exactos', () => {
      expect(clamp(1, 1, 10)).toBe(1);
      expect(clamp(10, 1, 10)).toBe(10);
    });

    it('lanza RangeError si min > max', () => {
      expect(() => clamp(5, 10, 1)).toThrow(RangeError);
    });

  });

});