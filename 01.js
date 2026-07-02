// console.log("Hello World!");





// console.log(typeof NaN);




// const name = "santhosh"
// const age = 25;
// console.log(`My name is ${name} and my age is ${age}`);






// let num1 = 10;
// let num2 = 20;
// let temp = num1;
// num1 = num2;
// num2 = temp;
// console.log(`num1: ${num1}, num2: ${num2}`);

// (num1,(num1=num2,num2=num1,num1)) // Swapping using destructuring;
// destructuring assignment is a JavaScript expression that makes it possible to unpack values from arrays, or properties from objects, into distinct variables. In the above line, we are using destructuring assignment to swap the values of num1 and num2 without using a temporary variable. The expression (num1, (num1=num2, num2=num1, num1)) effectively swaps the values of num1 and num2 in a single line.

// explanation of the destructuring assignment used for swapping:
// 1. (num1, (num1=num2, num2=num1, num1)) is a comma operator expression. The comma operator evaluates each of its operands (from left to right) and returns the value of the last operand.
// 2. Inside the parentheses, we have three expressions:
//    a. num1: This is the first expression, which evaluates to the current value of num1 (10).
//    b. (num1=num2, num2=num1, num1): This is the second expression, which is a sequence of assignments and evaluations:
//       - num1=num2: This assigns the value of num2 (20) to num1.
//       - num2=num1: This assigns the original value of num1 (10) to num2.
//       - num1: This evaluates to the new value of num1 (20).
// 3. The final result of the entire expression is the value of the last operand, which is 20. However, since we are not assigning this result to any variable, it effectively just swaps the values of num1 and num2.




// undefined in javascript is a primitive value that represents the absence of a value or an uninitialized variable. When a variable is declared but not assigned a value, it is automatically assigned the value undefined. It can also be explicitly assigned to a variable to indicate that it has no value.
// let x;
// console.log(x); // undefined



//null in JavaScript is a primitive value that represents the intentional absence of any object value. It is often used to indicate that a variable should have no value or that an object property is intentionally empty. Unlike undefined, which indicates that a variable has been declared but not assigned a value, null is explicitly assigned to a variable to indicate that it has no value.
    // let y = null;
    // console.log(y); // null






// 1.arithmetic operator   
// Number in js is a primitive data type that represents numeric values. JavaScript provides various arithmetic operators to perform mathematical operations on numbers. The basic arithmetic operators in JavaScript are:
// 1. Addition (+): Adds two numbers together.
// 2. Subtraction (-): Subtracts one number from another.
// 3. Multiplication (*): Multiplies two numbers.
// 4. Division (/): Divides one number by another.
// 5. Modulus (%): Returns the remainder of a division operation.
// 6. Exponentiation (**): Raises a number to the power of another number.
// 7. Increment (++): Increases a number by one.

//example of arithmetic operators in JavaScript:
// let a = 10;
// let b = 3;
// console.log(a + b); // 13
// console.log(a - b); // 7
// console.log(a * b); // 30
// console.log(a / b); // 3.333...
// console.log(a % b); // 1
// console.log(a ** b); // 1000
// console.log(++a); // 11




//2.area of circle
// let radius = 5;
// let area = Math.PI * radius * radius;
// console.log(`Area of circle with radius ${radius} is ${area}`);  




//3.area of rectangle  
// let length = 10;
// let width = 5;
// let rectangleArea = length * width;
// console.log(`Area of rectangle with length ${length} and width ${width} is ${rectangleArea}`);  




//4.calculate bmi
// let weight = 70; // in kg
// let height = 1.75; // in meters
// let bmi = weight / (height * height);
// console.log(`BMI is ${bmi}`);




// ==  and === in JavaScript are comparison operators used to compare values, but they differ in how they handle type coercion.
// == performs type coercion, converting both operands to the same type before comparison.
// === does not perform type coercion, and compares both the value and the type of the operands.
// example:
let num = 5;
let str = "5";
console.log(num == str); // true (type coercion)
console.log(num === str); // false (no type coercion)   





//24 print 1 to 10
for (let i = 1; i <= 10; i++) {
    console.log(i);
}



//2