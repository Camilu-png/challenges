# Diferencia Simétrica

Reto de [freeCodeCamp](https://www.freecodecamp.org/espanol/learn/coding-interview-prep/algorithms/find-the-symmetric-difference) — Preparación de Entrevistas de Programación.

## Problema

Dada una cantidad variable de arreglos, encontrar la diferencia simétrica: los elementos que aparecen en exactamente uno de los arreglos, aplicando la operación de forma acumulativa de izquierda a derecha.

**Ejemplo:**

```
sym([1, 2, 5], [2, 3, 5], [3, 4, 5]) → [1, 4, 5]
```

## Solución

La solución usa dos funciones:

- **`sym_only2(arg1, arg2)`** — retorna los elementos de `arg1` que no están en `arg2`, sin duplicados.
- **`sym(...args)`** — aplica la diferencia simétrica de forma acumulativa sobre todos los arreglos recibidos usando `arguments`, combinando `sym_only2(result, current)` y `sym_only2(current, result)` en cada iteración.

```js
function sym(args) {
  let result = [];
  for (let i = 0; i < arguments.length; i++) {
    result = sym_only2(result, arguments[i]).concat(
      sym_only2(arguments[i], result),
    );
  }
  return result.sort();
}

function sym_only2(arg1, arg2) {
  let result = [];
  for (let item of arg1) {
    if (!arg2.includes(item) && !result.includes(item)) {
      result.push(item);
    }
  }
  return result;
}
```

## Complejidad

|         |                                                |
| ------- | ---------------------------------------------- |
| Tiempo  | O(n²) por el uso de `includes` dentro del loop |
| Espacio | O(n) para el arreglo resultado                 |
