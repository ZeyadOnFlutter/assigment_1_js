//Problem 1
// var name = window.prompt("Enter your name");
// var age = +window.prompt("Enter your age");
// var currentYear = 2025;

// console.log(
//   `Hello ${name}! You are ${age} years old and you were born around ${currentYear - age}`
// );

//Problem 2
// var egp = +window.prompt("Enter amount in EGP").trim();
// var usd = egp / 47.22;
// var eur = egp / 54.35;
// var gbp = egp / 61.95;

// if (egp > 0) {
//   console.log(
//     `${egp} EGP = $${usd.toFixed(2)} USD, €${eur.toFixed(2)} EUR, £${gbp.toFixed(2)} GBP`
//   );
// } else {
//   console.log("Invalid amount");
// }

//Problem 3
// var num = +window.prompt("Enter a number");
// if (num % 2 == 0) {
//   console.log(`${num} is an even number`);
// } else {
//   console.log(`${num} is an odd number`);
// }
//Problem 4
// var hour = 17;
// if (hour >= 0 && hour <= 11) {
//   console.log("Good morning!");
// } else if (hour >= 12 && hour < 18) {
//   console.log("Good afternoon!");
// } else if (hour >= 18 && hour <= 23) {
//   console.log("Good evening!");
// } else {
//   console.log("Invalid hour");
// }

//Problem 5
// var score1 = +prompt("Enter score 1");
// var score2 = +prompt("Enter score 2");
// var score3 = +prompt("Enter score 3");

// var avg = (score1 + score2 + score3) / 3;
// if (avg >= 50) {
//   console.log(`Average: ${avg.toFixed(2)}, Status: Pass`);
// } else {
//   console.log(`Average: ${avg.toFixed(2)}, Status: Fail`);
// }

//Problem 6
// var num1 = +prompt("Enter number 1");
// var num2 = +prompt("Enter number 2");
// var operation = prompt("Enter operation (+, -, *, /)");
// switch (operation) {
//   case "+":
//     console.log(`${num1} + ${num2} = ${num1 + num2}`);
//     break;
//   case "-":
//     console.log(`${num1} - ${num2} = ${num1 - num2}`);
//     break;
//   case "*":
//     console.log(`${num1} * ${num2} = ${num1 * num2}`);
//     break;
//   case "/":
//     console.log(`${num1} / ${num2} = ${num1 / num2}`);
//     break;
//   default:
//     console.log("Invalid operation");
//     break;
// }

//Problem 7
// var number = +prompt("Enter a number");
// if (number > 0) {
//   for (var i = 1; i <= 10; i++) {
//     console.log(`${number} x ${i} = ${i * number}\n`);
//   }
// }

//Problem 8
// for(var i =2;i<=10;i++){
//   if(i%2==0){
//     console.log(i);
//   }
// }

//Problem 9
// var total = 1;
// for (var i = 5; i >= 1; i--) {
//   total = total * i;
// }
// console.log(total);

//Problem 10
// var i = 1;
// while (i * i < 50) {
//   i++;
// }
// console.log(i);

//Problem 11

// var num1 = +prompt("Enter number 1");
// var num2 = +prompt("Enter number 1");

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;

// console.log(`After Swapping: num1=${num1}, num2=${num2}`);

//Problem 12
// var age = +prompt("Enter your age");
// var ticket = prompt("Enter your ticket");
// if (ticket === "no") {
//   ticket = false;
// } else {
//   ticket = true;
// }

// if (age >= 18 || ticket === true) {
//   console.log(`Access granted: true`);
// } else {
//   console.log(`Access granted: false`);
// }

//Problem 13

// var num1 = +prompt("Enter number 1:");
// var num2 = +prompt("Enter number 2:");
// var num3 = +prompt("Enter number 3:");

// if (num1 >= num2 && num1 >= num3) {
//   console.log("Largest number is: " + num1);
// } else if (num2 >= num1 && num2 >= num3) {
//   console.log("Largest number is: " + num2);
// } else {
//   console.log("Largest number is: " + num3);
// }

//Problem 14
// var hours = +prompt("Enter hours:");
// var rate = +prompt("Enter rate:");
// var overtime = 0;

// var hoursOvertime = 0;
// if (hours > 40) {
//   hoursOvertime = hours - 40;
//   overtime = hoursOvertime * (rate * 1.5);
//   var regularOvertime = 40 * rate;
//   console.log(
//     `Regular: $${regularOvertime}, Overtime: $${overtime}, Total: $${regularOvertime + overtime}`
//   );
// } else {
//   var regular = hours * rate;
//   console.log(`Regular: $${regular}, Overtime: $${overtime}, Total: $${regular + overtime}`);
// }

//Problem 15

// var weight = +prompt("Enter your weight in kg:");
// var height = +prompt("Enter your height in m:");

// var bmi = weight / (height * height);

// if (bmi < 18.5) {
//   console.log(`BMI: ${bmi.toFixed(2)} - Underweight`);
// } else if (bmi >= 18.5 && bmi <= 24.9) {
//   console.log(`BMI: ${bmi.toFixed(2)} - Normal weight`);
// } else if (bmi > 24.9 && bmi <= 29.9) {
//   console.log(`BMI: ${bmi.toFixed(2)} - Overweight`);
// } else if (bmi > 30) {
//   console.log(`BMI: ${bmi.toFixed(2)} - Obese`);
// }

//Problem 16

// var purchaseAmount = +prompt("Enter purchase amount:");
// var tax = purchaseAmount * 0.1;
// var amountAfterTax = purchaseAmount + tax;

// if (purchaseAmount > 100) {
//   var discount = purchaseAmount * 0.05;
//   var amountAfterDiscount = amountAfterTax - discount;
//   console.log(
//     `Subtotal: $${purchaseAmount}, Tax: $${tax}, Discount: $${discount}, Final: $${amountAfterDiscount}`
//   );
// } else {
//   console.log(
//     `Subtotal: $${purchaseAmount}, Tax: $${tax}, Discount: $0, Final: $${amountAfterTax}`
//   );
// }

//Problem 17

// var operation = prompt("Enter operation 1 or 2 or 3");

// switch (operation) {
//   case "1":
//     var currentAmount = +prompt("Enter currentAmount:");
//     console.log(`Your balance is: $${currentAmount}`);
//     break;
//   case "2":
//     var amount = +prompt("Enter amount:");
//     var currentAmount = +prompt("Enter currentAmount:");
//     var newAmount = currentAmount - amount;
//     console.log(`Withdrew $${amount}. New balance: $${newAmount}`);
//     break;
//   case "3":
//     var amount = +prompt("Enter amount:");
//     var currentAmount = +prompt("Enter currentAmount:");
//     var newAmount = currentAmount + amount;
//     console.log(`Deposited $${amount}. New balance: $${newAmount}`);
//     break;
//   default:
//     console.log("Invalid operation");
//     break;
// }

//Problem 18
// for (var i = 1; i <= 100; i++) {
//   if (i % 3 === 0 && i % 5 === 0) {
//     console.log("FizzBuzz ");
//   } else if (i % 3 === 0) {
//     console.log("Fizz ");
//   } else if (i % 5 === 0) {
//     console.log("Buzz ");
//   } else {
//     console.log(`${i} `);
//   }
// }

//Problem 19
// var row = +prompt("Enter number of rows");
// for (var i = 1; i <= row; i++) {
//   for (var j = 1; j <= i; j++) {
//     console.log("*");
//   }
//   console.log("\n");
// }

//Problem 20

// var row = +prompt("Enter number of rows");
// for (var i = 1; i <= row; i++) {
//   for (var j = 1; j <= i; j++) {
//     console.log("*");
//   }
//   console.log("\n");
// }

// var row = +prompt("Enter number of rows");
// for (var i = 1; i <= row; i++) {
//   for (var j = 1; j < row; j++) {
//     console.log(" ");
//   }

//   for (var k = 1; k <= i; k++) {
//     console.log("*");
//   }
//   console.log("\n");
// }
