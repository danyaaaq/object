const products = [
  { name: "iii", price: 8 },
  { name: "hhh", price: 5 },
  { name: "ccc", price: 59}
]
function getAllPropValues(arr, prop) {
  const result = [];
  for (const obj of arr) {
    if (prop in obj) {
      result.push(obj[prop]);
    }
  }
  return result;
}
console.log(getAllPropValues(products, "name"));
