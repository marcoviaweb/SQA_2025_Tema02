// Aplicación Express mínima para demostración de pruebas de integración.
// Exporta la función `createApp()` que devuelve una instancia de la app
// con su propio estado en memoria (útil para tests, reinicia estado por test).

const express = require('express');

const { createState } = require('./state');

function createApp() {
  const state = createState();
  const app = express();
  app.use(express.json());

  // --- Helpers internos ---
  function calculateCartTotal() {
    return state.cart.items.reduce((sum, it) => {
      const prod = state.products.find(p => p.id === it.productId);
      return sum + (prod ? prod.price * it.quantity : 0);
    }, 0);
  }

  // GET /products -> devuelve el catálogo
  app.get('/products', (req, res) => {
    res.json(state.products);
  });

  // GET /cart -> devuelve el carrito y el total
  app.get('/cart', (req, res) => {
    res.json({ items: state.cart.items, total: calculateCartTotal() });
  });

  // POST /cart -> añade un producto al carrito
  // Body: { productId, quantity }
  app.post('/cart', (req, res) => {
    const { productId, quantity } = req.body;
    if (typeof productId !== 'number' || typeof quantity !== 'number' || quantity <= 0) {
      return res.status(400).json({ error: 'productId y quantity son requeridos y quantity > 0' });
    }

    const product = state.products.find(p => p.id === productId);
    if (!product) return res.status(400).json({ error: 'producto no encontrado' });

    // comprobar stock disponible
    const existingQtyInCart = state.cart.items.find(i => i.productId === productId)?.quantity || 0;
    if (product.stock < existingQtyInCart + quantity) {
      return res.status(409).json({ error: 'stock insuficiente' });
    }

    // añadir o incrementar
    const item = state.cart.items.find(i => i.productId === productId);
    if (item) item.quantity += quantity;
    else state.cart.items.push({ productId, quantity });

    return res.json({ items: state.cart.items, total: calculateCartTotal() });
  });

  // POST /checkout -> procesa el pedido, decrementa stock, crea order
  // Body: { customer: { name, email } }
  app.post('/checkout', (req, res) => {
    const customer = req.body.customer || {};
    if (!state.cart.items.length) return res.status(400).json({ error: 'carrito vacío' });
    if (!customer.name) return res.status(400).json({ error: 'customer.name es requerido' });

    // crear pedido
    const order = {
      id: state.nextOrderId++,
      items: state.cart.items.map(i => ({ productId: i.productId, quantity: i.quantity })),
      customer: { name: customer.name, email: customer.email || null },
      total: calculateCartTotal(),
      createdAt: new Date().toISOString()
    };

    // decrementar stock
    for (const it of state.cart.items) {
      const prod = state.products.find(p => p.id === it.productId);
      if (prod) prod.stock -= it.quantity;
    }

    // almacenar y vaciar carrito
    state.orders.push(order);
    state.cart.items = [];

    return res.status(201).json({ orderId: order.id });
  });

  // GET /orders/:id -> recuperar pedido por id (para aserciones en tests)
  app.get('/orders/:id', (req, res) => {
    const id = Number(req.params.id);
    const order = state.orders.find(o => o.id === id);
    if (!order) return res.status(404).json({ error: 'pedido no encontrado' });
    return res.json(order);
  });

  return app;
}

module.exports = { createApp };
