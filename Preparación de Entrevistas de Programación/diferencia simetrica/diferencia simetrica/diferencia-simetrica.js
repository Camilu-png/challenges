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
sym([1, 2, 5], [2, 3, 5], [3, 4, 5]);
