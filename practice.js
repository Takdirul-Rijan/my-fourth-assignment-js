// Task-1:
// Write a function to convert temperature from Celsius to Fahrenheit.
function celsiusToFahrenheit(celsius) {
  if (typeof celsius !== "number") {
    return "Invalid";
  }
  let fahrenheit = (celsius * 9) / 5 + 32;
  return fahrenheit;
}

let tempCelsius = true; // change to a number
let tempFahrenheit = celsiusToFahrenheit(tempCelsius);

if (tempFahrenheit === "Invalid") {
  console.log("Please enter a valid number for Celsius.");
} else {
  console.log(tempCelsius + "°C is equal to " + tempFahrenheit + "°F");
}

// Task-2:
// You are given an array of numbers. Count how many times the a number is repeated in the array

function repeatedNumbers(numbers, find) {
  if (!Array.isArray(numbers)) {
    return "Invalid array input";
  }
  if (typeof find !== "number") {
    return "Invalid number to search";
  }
  let count = 0;
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === find) {
      count++;
    }
  }
  return count;
}
const result = repeatedNumbers([5, 6, 11, 12, 11, 67, 11, 98, 5], 11);
console.log("Repeated times of the given number is:", result);

// Task-3:
// Write a function to count the number of vowels in a string.

function countVowels(str) {
  if (typeof str !== "string") {
    return "Invalid input";
  }
  let vowels = "aeiou";
  let lowerStr = str.toLowerCase();
  let count = 0;
  for (let i = 0; i < lowerStr.length; i++) {
    if (vowels.includes(lowerStr[i])) {
      count++;
    }
  }
  return count;
}
console.log(countVowels("dgs"));
