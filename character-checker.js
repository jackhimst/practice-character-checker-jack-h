const readline = require('readline-sync');

userInput = readline.question("Type your input: ");
userIndex = readline.questionInt("Provide an index number that will be used to search for the character at that index in your last input: ");

console.log("The character at index " + userIndex + " is " + userInput[userIndex] + ".");