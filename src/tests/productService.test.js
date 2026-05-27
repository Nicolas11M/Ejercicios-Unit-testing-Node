const ProductService =
  require('../productService');

const mockRepo = {
  findAll: jest.fn(),
  findById: jest.fn(),
  save: jest.fn()
};

describe('ProductService', () => {

  let service;

  beforeEach(() => {

    jest.clearAllMocks();

    service = new ProductService(mockRepo);
  });

  describe('getById()', () => {

    it('devuelve el producto correctamente', async () => {

      mockRepo.findById.mockResolvedValue({
        id: 1,
        name: 'Laptop',
        price: 3000
      });

      const result = await service.getById(1);

      expect(result.name).toBe('Laptop');

      expect(mockRepo.findById)
        .toHaveBeenCalledWith(1);

      expect(mockRepo.findById)
        .toHaveBeenCalledTimes(1);
    });

    it('lanza error si el producto no existe', async () => {

      mockRepo.findById.mockResolvedValue(null);

      await expect(
        service.getById(99)
      ).rejects.toThrow('Producto 99 no encontrado.');
    });

  });

  describe('getByCategory()', () => {

    it('devuelve productos de una categoría', async () => {

      mockRepo.findAll.mockResolvedValue([
        { id: 1, category: 'tech' },
        { id: 2, category: 'ropa' },
        { id: 3, category: 'tech' }
      ]);

      const result =
        await service.getByCategory('tech');

      expect(result).toHaveLength(2);
    });

    it('devuelve array vacío si no hay productos', async () => {

      mockRepo.findAll.mockResolvedValue([]);

      const result =
        await service.getByCategory('tech');

      expect(result).toEqual([]);
    });

  });

  describe('searchByName()', () => {

    it('encuentra productos por nombre', async () => {

      mockRepo.findAll.mockResolvedValue([
        { name: 'Laptop Gamer' },
        { name: 'Mouse Gamer' },
        { name: 'Teclado' }
      ]);

      const result =
        await service.searchByName('gamer');

      expect(result).toHaveLength(2);
    });

    it('la búsqueda es case-insensitive', async () => {

      mockRepo.findAll.mockResolvedValue([
        { name: 'Laptop Gamer' }
      ]);

      const result =
        await service.searchByName('GAMER');

      expect(result).toHaveLength(1);
    });

    it('lanza error si query está vacío', async () => {

      await expect(
        service.searchByName('')
      ).rejects.toThrow(Error);
    });

  });

  describe('create()', () => {

    it('guarda un producto válido', async () => {

      const product = {
        name: 'Monitor',
        price: 1200
      };

      mockRepo.save.mockResolvedValue(product);

      const result =
        await service.create(product);

      expect(result.name).toBe('Monitor');

      expect(mockRepo.save)
        .toHaveBeenCalledTimes(1);

      expect(mockRepo.save)
        .toHaveBeenCalledWith(product);
    });

    it('lanza error si falta el nombre', async () => {

      await expect(
        service.create({
          price: 100
        })
      ).rejects.toThrow(Error);

      expect(mockRepo.save)
        .not.toHaveBeenCalled();
    });

    it('lanza error si el precio es inválido', async () => {

      await expect(
        service.create({
          name: 'Mouse',
          price: -50
        })
      ).rejects.toThrow(Error);

      expect(mockRepo.save)
        .not.toHaveBeenCalled();
    });

  });

});