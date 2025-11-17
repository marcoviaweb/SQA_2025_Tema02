// Tests de integración mínimos con Jest + Supertest.
// Ejercitan el flujo: añadir al carrito -> checkout crea pedido y reduce stock,
// y el caso de checkout con carrito vacío.

const request = require('supertest');
const { createApp } = require('../../src/app');

let app;

beforeEach(() => {
  // Cada test obtiene una nueva instancia de la app con estado reiniciado
  app = createApp();
});

test('happy path: add to cart -> checkout crea pedido y reduce stock', async () => {
  // 1. Añadir 2 unidades del producto id=1 (stock inicial 5)
  // Esperamos respuesta 200 y que el carrito se actualice correctamente.
  await request(app)
    .post('/cart')
    .send({ productId: 1, quantity: 2 })
    .expect(200); // Si hay error de stock o datos, el test fallará aquí

  // 2. Hacer checkout con datos de cliente
  // Esperamos respuesta 201 y que nos devuelva un orderId numérico.
  const checkoutRes = await request(app)
    .post('/checkout')
    .send({ customer: { name: 'Ana', email: 'ana@example.com' } })
    .expect(201);

  // Comprobamos que el orderId es un número (pedido creado)
  const orderId = checkoutRes.body.orderId;
  expect(typeof orderId).toBe('number');

  // 3. Recuperar el pedido recién creado y verificar cantidad de items
  // Esperamos que el pedido tenga 2 unidades del producto id=1
  const orderRes = await request(app).get(`/orders/${orderId}`).expect(200);
  expect(orderRes.body).toHaveProperty('items');
  expect(orderRes.body.items[0].quantity).toBe(2);

  // 4. Verificar que el stock del producto se redujo correctamente (de 5 a 3)
  const productsRes = await request(app).get('/products').expect(200);
  const prod = productsRes.body.find(p => p.id === 1);
  expect(prod.stock).toBe(3); // Si no se descontó, el test falla

  // 5. Verificar que el carrito quedó vacío después del checkout
  const cartRes = await request(app).get('/cart').expect(200);
  expect(cartRes.body.items.length).toBe(0); // El carrito debe estar vacío
});

test('checkout falla cuando el carrito está vacío', async () => {
  // Intentar hacer checkout sin haber añadido productos al carrito
  // Esperamos respuesta 400 (error de negocio: carrito vacío)
  await request(app)
    .post('/checkout')
    .send({ customer: { name: 'Ana' } })
    .expect(400);
});
