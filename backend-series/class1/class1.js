//array and objects
//function return
//async js coding

var array = [1, 2, 3, 4, 5, "ayush", {}]; //can put any type of values in js arrays

var arr = [1, 2, 3, 4, 5];

//array iteration using for each
arr.forEach((value) => {
  value += 2;
  console.log(value);
});

//array map
const arr13 = arr.map((val) => {
  return 13;
});
console.log(arr13);

//array filtering
const filteredArray = arr.filter((vale) => {
  if (vale > 21) return true;
  else return false;
});
console.log(filteredArray);

//element finding in an array using indexOf
console.log(arr.indexOf(2));

//object

const obj = {
  name: "ayush",
  age: 21,
};

console.log(obj.name);

//object freezing
Object.freeze(obj); //this will freeze the object and not let any changes to the object

// obj.name = "vidushi"
console.log(obj.name); //this will change the value of name inside the object

//object cloning
const obj2 = Object.assign({}, obj); //this will clone the object

obj2.name = "vidushi";
console.log(obj2.name);

obj2.age = 19;
console.log(obj2.age);

//object destructuring
const { name } = obj2;
console.log(name);
//object destructuring is used to extract the values from the object

//async nature of js
async function getData() {
  const res = await fetch(`https://randomuser.me/api/`);
  const data = await res.json();
  console.log(data);
}

getData();

