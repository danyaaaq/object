function calculateTotalPrice(allProducts, productName) {
  let total = 0;
  for (const product of allProducts) {
    if (product.name === productName) {
      total += product.ціна * product.кількість;
    }
  }
  return total;
}
const products = [
  { name: "uuu", ціна: 1, кількість: 32 },
  { name: "kkk", ціна: 11, кількість: 8 },
  { name: "hhh", ціна: 99, кількість: 56 }
]
console.log(calculateTotalPrice(products, "uuu"))
console.log(calculateTotalPrice(products, "hhh"))
console.log(calculateTotalPrice(products, "kkk"))