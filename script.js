// 1. 
var num = parseFloat(prompt("Enter a positive number:"));

document.write("Number: " + num + "<br>");
document.write("Round off value: " + Math.round(num) + "<br>");
document.write("Floor value: " + Math.floor(num) + "<br>");
document.write("Ceil value: " + Math.ceil(num));

// 2. 
var num = parseFloat(prompt("Enter a negative number:"));

document.write("Number: " + num + "<br>");
document.write("Round off value: " + Math.round(num) + "<br>");
document.write("Floor value: " + Math.floor(num) + "<br>");
document.write("Ceil value: " + Math.ceil(num));

// 3. 
var num = parseFloat(prompt("Enter a number:"));
document.write("Absolute value: " + Math.abs(num));



// 4. 
var dice = Math.floor(Math.random() * 6) + 1;
document.write("Dice Value: " + dice);

// 5. 
var toss = Math.floor(Math.random() * 2) + 1;

if (toss === 1) {
    document.write("Coin Value: Heads");
} else {
    document.write("Coin Value: Tails");
}

// 6. 
var randomNum = Math.floor(Math.random() * 100) + 1;
document.write("Random number between 1 and 100: " + randomNum);

// 7. 
var weight = prompt("Enter your weight:");
var parsedWeight = parseFloat(weight);

document.write("Your weight is: " + parsedWeight + " kgs");



// 8. 
var secretNumber = Math.floor(Math.random() * 10) + 1;
var userGuess = parseInt(prompt("Guess the secret number (1 to 10):"));

if (userGuess === secretNumber) {
    alert("Congratulations! You guessed the secret number.");
} else {
    alert("Try again! The secret number was " + secretNumber);
}