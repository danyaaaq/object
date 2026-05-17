function countProps(obj) {
  return Object.keys(obj).length;
}
const user = {
  name: "даня",
  age: 14,
  hobby: "баскетбол"
}
console.log(countProps(user))