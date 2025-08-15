// Task-4:
// Write a function to find the longest word in a given string.

// sample-input: I am learning Programming to become a programmer

// sample-output: Programming

function findLongestWord(sentence) {
  if (typeof sentence !== "string") {
    return "Invalid input";
  }
  let words = sentence.split(" ");

  let longest = words[0];

  for (let i = 0; i < words.length; i++) {
    if (words[i].length > longest.length) {
      longest = words[i];
    }
  }
  return longest;
}
console.log(
  findLongestWord("I am learning Programming to become a programmer")
);
