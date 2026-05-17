const employees = {
  даня: 509395,
  маша: 88768,
  аня: 7867867
}
function findBestEmployee(employees) {
  let bestEmployee = "";
  let maxTasks = 0;
  for (const name in employees) {
    if (employees[name] > maxTasks) {
      maxTasks = employees[name];
      bestEmployee = name;
    }
  }
  return bestEmployee;
}
console.log(findBestEmployee(employees))