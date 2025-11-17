# Jest — Breve referencia y comandos usados

## ¿Qué es Jest?
Jest es un framework de pruebas para JavaScript (creado por Meta) que sirve para ejecutar tests unitarios. Proporciona un runner de tests, utilidades para aserciones (`expect`), y herramientas para crear mocks. Se ejecuta sobre Node.js y es muy usado en proyectos frontend y backend.

---

## Instalación y configuración (mínima)
1. Inicializar package.json (si no existe):

```powershell
npm init -y
```

2. Instalar Jest como dependencia de desarrollo:

```powershell
npm install --save-dev jest
```

3. Añadir el script de test en `package.json`:

```json
{
  "scripts": {
    "test": "jest"
  }
}
```

4. Ejecutar tests:

```powershell
npm test
```

---

## Comandos y matchers más utilizados
A continuación se documentan los elementos más utlizados. Para cada uno se incluye sintaxis y un ejemplo sencillo.

### `describe(name, fn)`
- Propósito: agrupar pruebas relacionadas en una suite.
- Sintaxis:

```js
describe('Nombre de la suite', () => {
  // tests y hooks aquí
});
```

- Ejemplo mínimo:

```js
describe('Carrito (Cart) - pruebas', () => {
  // aquí irán beforeEach y test
});
```

### `beforeEach(fn)`
- Propósito: ejecutar código antes de cada prueba dentro del `describe`. Se usa para inicializar el estado (por ejemplo, crear una nueva instancia del objeto bajo prueba).
- Sintaxis:

```js
let cart;
beforeEach(() => {
  cart = new Cart();
});
```

- Ejemplo: crea un `cart` limpio antes de cada test.

### `test(name, fn)` (alias `it(name, fn)`)
- Propósito: definir un caso de prueba.
- Sintaxis:

```js
test('descripción del comportamiento', () => {
  // arrange
  // act
  // assert
});
```

- Ejemplo:

```js
test('agrega ítems y calcula total correctamente', () => {
  cart.addItem({ id: 1, price: 10, quantity: 2 });
  expect(cart.getTotal()).toBe(20);
});
```

### `expect(value)`
- Propósito: punto de entrada para las aserciones. Encadena matchers como `toBe` o `toThrow`.
- Sintaxis y ejemplo:

```js
expect(cart.getTotal()).toBe(75.5);
```

### `toBe(expected)`
- Propósito: comparar valores primitivos con igualdad estricta (`===`). Usado para totales y booleanos en `cart.test.js`.
- Sintaxis y ejemplos:

```js
expect(cart.getTotal()).toBe(25.0);
expect(cart.removeItem(10)).toBe(true);
```

### `toThrow()`
- Propósito: comprobar que una función lanza una excepción. En las pruebas del carrito se usa para validar entradas inválidas (precio negativo, descuento fuera de rango, etc.).
- Sintaxis: pasar una función que, cuando se ejecute, debe lanzar.
- Ejemplo:

```js
expect(() => cart.addItem({ id: 2, price: -5 })).toThrow();
expect(() => cart.applyDiscount(150)).toThrow();
```

---

