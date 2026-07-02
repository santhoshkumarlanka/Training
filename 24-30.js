for (let i = 1; i <= 10; i++) {
    console.log(i);
}





for(let i=10; i>=1; i--){
    console.log(i);
}





let multiply = 2;
for(let i=1; i<=10; i++){
    console.log(i*multiply);
}





let num = 5;
let factorial = 1;
for(let i=1; i<=num; i++){
    factorial *= i;
}
console.log(`Factorial of ${num} is ${factorial}`);






let fib = [0, 1];
for(let i=2; i<10; i++){
    fib[i] = fib[i-1] + fib[i-2];
}
let number = prompt("enter a number<10 : ");
console.log(`Fibonacci series up to ${number}: ${fib.slice(0, number).join(', ')}`);