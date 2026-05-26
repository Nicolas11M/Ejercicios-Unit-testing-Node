const {
  maskEmail,
  reverseWords,
  extractHashtags
} = require('../stringProcessor');

describe('stringProcessor', () => {

  describe('maskEmail()', () => {

    it('oculta correctamente el email', () => {
      expect(maskEmail('sergio@gmail.com'))
        .toBe('s****o@gmail.com');
    });

    it('devuelve el email igual si el usuario tiene 1 carácter', () => {
      expect(maskEmail('a@gmail.com'))
        .toBe('a@gmail.com');
    });

    it('lanza error si el email no contiene @', () => {
      expect(() => maskEmail('correo-invalido'))
        .toThrow(Error);
    });

  });

  describe('reverseWords()', () => {

    it('invierte correctamente las palabras', () => {
      expect(reverseWords('hola mundo node'))
        .toBe('node mundo hola');
    });

    it('maneja múltiples espacios', () => {
      expect(reverseWords('hola    mundo'))
        .toBe('mundo hola');
    });

    it('devuelve vacío si el texto está vacío', () => {
      expect(reverseWords(''))
        .toBe('');
    });

    it('funciona con una sola palabra', () => {
      expect(reverseWords('javascript'))
        .toBe('javascript');
    });

  });

  describe('extractHashtags()', () => {

    it('extrae múltiples hashtags', () => {
      expect(
        extractHashtags('Me gusta #node y #testing')
      ).toEqual(['#node', '#testing']);
    });

    it('devuelve array vacío si no hay hashtags', () => {
      expect(
        extractHashtags('Hola mundo')
      ).toEqual([]);
    });

    it('ignora # sin texto después', () => {
      expect(
        extractHashtags('hola #')
      ).toEqual([]);
    });

  });

});