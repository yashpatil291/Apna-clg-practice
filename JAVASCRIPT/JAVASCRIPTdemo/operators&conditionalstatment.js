// arithematic operators
let a = 5;
let b = 20;

console.log("a+b=", a + b);
console.log("a-b=", a - b);
console.log("a*b=", a * b);
console.log("b/a=", b / a);
console.log("b%a = ", b % a);
console.log("a**b=", a ** b);

// urinary operator increment decrement

let z = 30;
let y = 25;

console.log("z=", z, "& y=", y);
z++;
console.log("Z=", z);
z--;
console.log("Z=", z);
y++;
console.log("y=", y);
y--;
console.log("y=", y);

// Assignment operator
let p = 40;
let q = 50;

console.log(`value of p is = ${p}`);
console.log(`value of q is = ${q}`);

q += p;
console.log(`new value of q is = ${q}`);

q -= p;
console.log(`new value of q is = ${q}`);

q *= p;
console.log(`new value of q is = ${q}`);

q /= p;
console.log(`new value of q is = ${q}`);

console.log(`q=${q}`);
q /= 10;
console.log(`new value of q is = ${q}`);

// comarision operators

let apple = 35;
let banana = 45;

console.log(
  `the number of banana == the number of apple is a ${banana == apple} statment`,
);

console.log(
  `the number of banana != the number of apple is a ${banana != apple} statment`,
);

console.log(
  `the number of banana <= the number of apple is a ${banana <= apple} statment`,
);

console.log(
  `the number of banana >= the number of apple is a ${banana >= apple} statment`,
);

// logical operators

let h = 6;
let i = 5;

let cond1 = h > i;
let cond2 = h === 6;

console.log(`cond1 and cond2 is = ${cond1 && cond2}`);

console.log(`cond1 and cond2 is = ${cond1 || cond2}`);

console.log(`cond1 and cond2 is = ${!(h == i)}`);
console.log(`cond1 and cond2 is = ${!(h != i)}`);

// if statment

let age = 24;

if (age >= 18) {
  console.log(`you can vote`);
}

const studentresult = {
  fullname: "yashraj",
  result: 45,
};

if (studentresult.result >= 35) {
  console.log(
    ` the student ${studentresult.fullname} with marks ${studentresult.result} is pass`,
  );
} else {
  console.log(
    ` the student ${studentresult.fullname} with marks ${studentresult.result} is fail`,
  );
}

const budgetprice = {
  product: "Laptop",
  price: 45000,
};
if (budgetprice.price <= 30000) {
  console.log(`the ${budgetprice.product} is in budget we can buy it`);
} else {
  console.log(`the ${budgetprice.product} is out of budget we can not buy it`);
}

let number = 45;
if (number % 2 === 0) {
  console.log(`${number}is even`);
} else {
  console.log(`${number}is odd`);
}

// else-if statment
let mode = "blue";
let color;

if (mode === "dark") {
  color = "black";
} else if (mode === "blue") {
  color = "blue";
} else if (mode === "pink") {
  color = "pink";
} else {
  color === "white";
}

console.log(color);
