// Estado en memoria para la demo mínima de eCommerce.
// Exportamos una fábrica `createState()` para poder reinicializar el estado
// en cada test (aislamiento).

function createState() {
  return {
    // Catálogo mínimo: un solo producto para mantener la demo simple
    products: [
      { id: 1, name: 'Taza', price: 10, stock: 5 }
    ],
    // Carrito global simplificado: { items: [{ productId, quantity }] }
    cart: {
      items: []
    },
    // Pedidos almacenados en memoria
    orders: [],
    // Contador simple para id de pedidos
    nextOrderId: 1
  };
}

module.exports = { createState };
