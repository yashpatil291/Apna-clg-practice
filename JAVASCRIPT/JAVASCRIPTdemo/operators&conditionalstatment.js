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
