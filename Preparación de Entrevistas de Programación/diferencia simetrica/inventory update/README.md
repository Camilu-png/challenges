# Inventory Update

Reto de [freeCodeCamp](https://www.freecodecamp.org/espanol/learn/coding-interview-prep/algorithms/inventory-update) — Preparación de Entrevistas de Programación.

## Problema

Dado un inventario actual (`arr1`) y una entrega nueva (`arr2`), ambos como arreglos de pares `[cantidad, nombre]`:

- Si el artículo ya existe en `arr1`, sumar la cantidad nueva a la existente.
- Si el artículo no existe, agregarlo.
- Retornar el inventario resultante ordenado alfabéticamente por nombre.

**Ejemplo:**

```
curInv = [[21, "Bowling Ball"], [2, "Dirty Sock"], [1, "Hair Pin"], [5, "Microphone"]]
newInv = [[2, "Hair Pin"], [3, "Half-Eaten Apple"], [67, "Bowling Ball"], [7, "Toothpaste"]]

→ [[88, "Bowling Ball"], [2, "Dirty Sock"], [3, "Hair Pin"], [3, "Half-Eaten Apple"], [5, "Microphone"], [7, "Toothpaste"]]
```

## Solución

Se itera sobre `arr2`. Para cada ítem se busca si ya existe en `arr1` usando `Array.some()`:

- Si existe: se recorre `arr1` para encontrarlo y se acumula la cantidad.
- Si no existe: se agrega directamente con `push`.

Al final se ordena `arr1` alfabéticamente con `localeCompare`.

```js
function updateInventory(arr1, arr2) {
  for (let item of arr2) {
    if (!arr1.some((item1) => item1[1] === item[1])) {
      arr1.push(item);
    } else {
      for (let item1 of arr1) {
        if (item[1] === item1[1]) {
          item1[0] += item[0];
        }
      }
    }
  }
  arr1.sort((a, b) => a[1].localeCompare(b[1]));
  return arr1;
}
```

## Complejidad

|         |                                                    |
| ------- | -------------------------------------------------- |
| Tiempo  | O(n·m) donde n = largo de arr2 y m = largo de arr1 |
| Espacio | O(1) extra — se modifica arr1 en lugar             |
