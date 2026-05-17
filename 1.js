const user = {
  name: "даня",
  age: 14,
  hobby: "баскетбол",
  premium: true
};
user.mood = "happy";
user.hobby = "skydiving";
user.premium = false;
for (const key of Object.keys(user)) {
  console.log(`${key}: ${user[key]}`)
}