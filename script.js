// 1. Start
// 2. Get number n
// 3. Set result = 1
// 4. Loop from 1 to n
// 5. Multiply result by i
// 6. Return result
// 7. End

var num = prompt("What number do you want to find the factorial of?");

function factorialIterative(n) {
    let result = 1;

    for (let i = 1; i <= n; i++) {
        result = result * i;
    }

    return result;
}

console.log(factorialIterative(num));

// 1. Start
// 2. If n == 0 return 1
// 3. Else return n × factorial(n-1)
// 4. End

var num = prompt("What number do you want to find the factorial of?");

function factorialRecursive(n) {

    if (n == 0) {
        return 1;
    }

    return n * factorialRecursive(n - 1);
}

console.log(factorialRecursive(num));

