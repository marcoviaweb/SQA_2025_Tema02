// Implementación sencilla de un carrito de compras para demo de pruebas unitarias.
// Comentarios en español explican cada método.

// Item esperado: { id: string|number, name: string, price: number, quantity?: number }

class Cart {
  constructor() {
    // Lista de items en el carrito
    this.items = [];
    // Porcentaje de descuento aplicado (0-100)
    this.discount = 0;
  }

  // Añade un item al carrito. Si el mismo id ya existe, suma la cantidad.
  addItem(item) {
    // Validaciones básicas: debe existir precio numérico >= 0
    if (!item || typeof item.price !== 'number' || item.price < 0) {
      throw new Error('Item inválido: debe tener un precio numérico >= 0');
    }
    // Por defecto, si no se indica cantidad, se asume 1
    if (!item.quantity) item.quantity = 1;

    const existing = this.items.find(i => i.id === item.id);
    if (existing) {
      existing.quantity += item.quantity;
    } else {
      // Clonamos para evitar mutaciones externas
      this.items.push({ ...item });
    }
  }

  // Elimina un item por su id. Devuelve true si se eliminó, false si no se encontró.
  removeItem(itemId) {
    const idx = this.items.findIndex(i => i.id === itemId);
    if (idx === -1) return false;
    this.items.splice(idx, 1);
    return true;
  }

  // Calcula el total aplicando el descuento actual. Devuelve número con 2 decimales.
  getTotal() {
    const subtotal = this.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const total = subtotal * (1 - this.discount / 100);
    // Redondeamos a 2 decimales para evitar problemas de punto flotante en las pruebas
    return +total.toFixed(2);
  }

  // Aplica un descuento en porcentaje (0-100). Lanza error si el valor no es válido.
  applyDiscount(percent) {
    if (typeof percent !== 'number' || percent < 0 || percent > 100) {
      throw new Error('Descuento inválido: debe ser número entre 0 y 100');
    }
    this.discount = percent;
  }

  // Limpia el carrito (util para tests)
  clear() {
    this.items = [];
    this.discount = 0;
  }
}

module.exports = Cart;
