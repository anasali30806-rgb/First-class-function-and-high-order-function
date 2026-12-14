
// Question  01


// let studentName = function(){
//     console.log("Hello guest");
// }
// studentName();


// Question 02


// let studentName = function () {
//     console.log("Hello guest");
// }


// let mssg = function (callback) {
//     callback();
// }
// mssg(studentName);


// SMIT QUESTIONS



// ==========================================
// FIRST-CLASS & HIGHER-ORDER FUNCTIONS
// MCQs - Correct Answers
// ==========================================

// 1. What is the output?
// Answer: Hello

let greet = function() {
    console.log("Hello");
};

greet();


// 2. Which statement is correct about First-Class Functions?
// Answer: Functions can be treated like values


// 3. What is the output?
// Answer: 9

function add(a, b) {
    return a + b;
}

function run(fn) {
    return fn(4, 5);
}

console.log(run(add));


// 4. Which one is a Higher-Order Function?
// Answer: function run(fn) { fn(); }

function greet2() {
    console.log("Hi");
}

function runFunction(fn) {
    fn();
}


// 5. What does this pass?
// Answer: Function reference

runFunction(greet2);


// 6. A Higher-Order Function can...
// Answer: Receive or return a function, or both



// ==========================================
// TASK: SMART SHOPPING DISCOUNT SYSTEM
// ==========================================

// 10% Discount Function

function discount10(price) {
    return price - (price * 10 / 100);
}


// 20% Discount Function

function discount20(price) {
    return price - (price * 20 / 100);
}


// Higher-Order Function

function calculateFinalPrice(price, discountFunction) {
    return discountFunction(price);
}


// Passing Functions as Arguments

let finalPrice1 = calculateFinalPrice(1000, discount10);

let finalPrice2 = calculateFinalPrice(1000, discount20);


// Display Final Prices

console.log("10% Discount Price:", finalPrice1);

console.log("20% Discount Price:", finalPrice2);


// ==========================================
// END OF TASK
// ==========================================
