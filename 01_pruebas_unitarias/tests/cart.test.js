// Pruebas unitarias para la clase Cart usando Jest.
// Cada prueba incluye comentarios que explican qué se está verificando.

const Cart = require('../src/cart');

describe('Carrito (Cart) - pruebas unitarias básicas', () => {
  let cart;

  // Antes de cada prueba creamos una instancia limpia
  beforeEach(() => {
    cart = new Cart();
  });

  test('agrega ítems y calcula total correctamente', () => {
    // Agregamos dos ítems distintos
    cart.addItem({ id: 1, name: 'Camisa', price: 20.0, quantity: 2 }); // 40.00
    cart.addItem({ id: 2, name: 'Pantalón', price: 35.5, quantity: 1 }); // 35.50

    // Total esperado = 75.50
    expect(cart.getTotal()).toBe(75.5);
  });

  test('agregar mismo id suma cantidades', () => {
    // Agregar la misma id varias veces debe sumar la cantidad
    cart.addItem({ id: 'A', name: 'Calcetines', price: 5.0, quantity: 2 }); // 10
    cart.addItem({ id: 'A', name: 'Calcetines', price: 5.0, quantity: 3 }); // +15

    // Total esperado = 25.00
    expect(cart.getTotal()).toBe(25.0);
  });

  test('eliminar item existente y no existente', () => {
    cart.addItem({ id: 10, name: 'Gorra', price: 12.5, quantity: 1 });

    // Eliminar id 10 debe devolver true
    expect(cart.removeItem(10)).toBe(true);
    // Intentar eliminar otra vez devuelve false
    expect(cart.removeItem(10)).toBe(false);
    // Carrito vacío => total 0
    expect(cart.getTotal()).toBe(0);
  });

  test('aplicar descuento afecta el total', () => {
    cart.addItem({ id: 1, name: 'Camiseta', price: 50.0, quantity: 1 });
    cart.applyDiscount(10); // 10% de descuento

    // Total esperado = 50 - 10% = 45.00
    expect(cart.getTotal()).toBe(45.0);
  });

  test('errores en item inválido y descuento inválido', () => {
    // Item sin precio válido
    expect(() => cart.addItem({ id: 2, name: 'Malo', price: -5 })).toThrow();

    // Descuento inválido (mayor a 100)
    expect(() => cart.applyDiscount(150)).toThrow();

    // Descuento inválido (tipo)
    expect(() => cart.applyDiscount('50')).toThrow();
  });
});
