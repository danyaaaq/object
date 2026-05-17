const salaries = {
  даня: 4422,
  маша: 1121,
  аня: 21
}
function countTotalSalary(employees) {
  let total = 0;
  for (const name in employees) {
    total += employees[name];
  }
  return total
}
console.log(countTotalSalary(salaries))