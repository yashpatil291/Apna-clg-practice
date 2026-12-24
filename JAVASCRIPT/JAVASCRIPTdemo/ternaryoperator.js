let age = 18;

let result = age >= 18 ? "Adult" : "not Adult";

console.log(age);
console.log(result);

// mdn docs
// practice question 1
let number = prompt("enter the number ");

if (number % 5 === 0) {
  console.log(`${number} is a multiple of 5`);
} else {
  console.log(`${number} is not a multiple of 5`);
}

// practice question 2

let studentname = "yashraj";
let score = prompt("enter score");

if (score >= 90 && score <= 100) {
  console.log(`${studentname} got the grade A`);
} else if (score >= 80 && score <= 89) {
  console.log(`${studentname} got the grade B`);
} else if (score >= 70 && score <= 79) {
  console.log(`${studentname} got the grade C`);
} else if (score >= 35 && score <= 69) {
  console.log(`${studentname} is pass with avarage marks`);
} else {
  console.log(`${studentname} is fail`);
}
