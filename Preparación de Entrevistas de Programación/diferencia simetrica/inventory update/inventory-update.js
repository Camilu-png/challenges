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

// Ejemplo listas de inventario
var curInv = [
  [21, "Bowling Ball"],
  [2, "Dirty Sock"],
  [1, "Hair Pin"],
  [5, "Microphone"],
];

var newInv = [
  [2, "Hair Pin"],
  [3, "Half-Eaten Apple"],
  [67, "Bowling Ball"],
  [7, "Toothpaste"],
];

console.log(updateInventory(curInv, newInv));
