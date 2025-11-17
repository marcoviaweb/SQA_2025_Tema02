# Pruebas de integración: Sistema de carrito de compras (eCommerce)

## ¿De qué trata este ejercicio?

Este ejercicio demuestra **pruebas de integración** en una funcionalidad de una aplicación real.
Se implementa un carrito de compras y su flujo de checkout en un sistema de eCommerce.

**Objetivo pedagógico:**
- Entender la diferencia entre pruebas unitarias (una función aislada) y pruebas de integración (múltiples componentes trabajando juntos).
- Ver cómo una prueba de integración ejercita la API HTTP, la lógica de negocio y el estado persistente todo junto.

---

## ¿Cómo funcionan las pruebas de integración aquí?

Una **prueba de integración** verifica que varios componentes trabajen bien juntos. En este caso:

1. **Cliente HTTP** (Supertest) → envía solicitudes HTTP a la app
2. **API Express** → recibe las solicitudes, ejecuta lógica
3. **Estado en memoria** → almacena productos, carrito, pedidos
4. **Respuestas HTTP** → valida código de estado y datos

**Flujo de ejemplo:**

```
Usuario (test) → POST /cart → Lógica: validar stock → Guardar en estado → Respuesta 200
                                             ↓
                           Estado se actualiza (carrito tiene 2 items)

Usuario (test) → POST /checkout → Lógica: crear pedido, decrementar stock, vaciar carrito
                                             ↓
                           Estado se actualiza (pedido creado, stock reducido)

Usuario (test) → GET /orders/1 → Lógica: buscar pedido → Respuesta con datos del pedido
```

---

## Componentes que se integran

| Componente | Archivo | ¿Qué hace? |
|---|---|---|
| **API HTTP** | `src/app.js` | Expone endpoints (GET /products, POST /cart, etc.) |
| **Estado (datos)** | `src/state.js` | Almacena productos, carrito y pedidos en memoria |
| **Tests** | `tests/integration/cart.test.js` | Ejercita el flujo completo: añadir → checkout → verificar |

**Cómo se relacionan:**
- `app.js` **importa** `state.js` para crear el estado.
- `app.js` expone rutas que **modifican** ese estado (añadir al carrito, crear pedido).
- Los tests **llaman a las rutas HTTP** y **verifican** que el estado cambió correctamente.

---

## Estructura del proyecto

```
02_pruebas_integracion/
├── src/
│   ├── app.js           # Aplicación Express con las rutas
│   └── state.js         # Función que crea el estado inicial (productos, carrito, pedidos)
├── tests/
│   └── integration/
│       └── cart.test.js # Tests de integración: flujos completos
├── package.json         # Dependencias: express, jest, supertest
└── README.md            # Este archivo
```

---

## ¿Qué se prueba?

### Test 1: Flujo feliz (happy path)
**Escenario:** Un cliente añade un producto al carrito y hace checkout.

**Pasos:**
1. POST /cart con `{ productId: 1, quantity: 2 }` → esperamos 200 y carrito actualizado
2. POST /checkout con datos del cliente → esperamos 201 y un orderId
3. GET /orders/{orderId} → verificamos que el pedido contiene 2 items
4. GET /products → verificamos que el stock se redujo (de 5 a 3)
5. GET /cart → verificamos que el carrito quedó vacío

**¿Por qué es una prueba de integración?**
- Ejercita múltiples rutas (POST /cart, POST /checkout, GET /products, GET /orders)
- Verifica que el estado cambió correctamente en cada paso (stock, carrito, pedidos)
- Simula un flujo real de usuario

### Test 2: Caso de error
**Escenario:** Un cliente intenta hacer checkout con el carrito vacío.

**Pasos:**
1. POST /checkout sin antes añadir nada al carrito → esperamos 400 (error)

**¿Por qué es importante?**
- Verifica que el sistema rechaza operaciones inválidas (negocio + validación)
- Asegura que no se crean pedidos vacíos

---

## Instrucciones para ejecutar

### Paso 1: Instalar dependencias
```powershell
cd 02_pruebas_integracion
npm install
```

### Paso 2: Ejecutar los tests
```powershell
npm test
```

**Salida esperada:**
```
 PASS  tests/integration/cart.test.js
  ✓ happy path: add to cart -> checkout crea pedido y reduce stock (118 ms)
  ✓ checkout falla cuando el carrito está vacío (9 ms)

Test Suites: 1 passed, 1 total
Tests:       2 passed, 2 total
```

---

## Notas técnicas

- **Estado in-memory:** No usamos base de datos; todo se guarda en variables JavaScript. Esto simplifica la demo pero lo hace ideal para tests rápidos.
- **Reinicio de estado:** Cada test obtiene una nueva instancia de la app (`beforeEach`), garantizando que los tests no interfieran entre sí.
- **--runInBand:** Jest ejecuta los tests en serie (no en paralelo) para evitar problemas con estado global.
- **Supertest:** Permite hacer llamadas HTTP a la app sin abrir un puerto real en la red.

---

## ¿Cómo extender este ejercicio?

Algunas ideas para practicar:
1. **Añadir validaciones:** Verificar que `customer.name` no esté vacío.
2. **Más casos de error:** Stock insuficiente, producto no encontrado.
3. **Con base de datos:** Reemplazar el estado in-memory con SQLite o PostgreSQL.
4. **Autenticación:** Múltiples carritos (uno por usuario).
5. **Descuentos:** Aplicar códigos de cupón al hacer checkout.
