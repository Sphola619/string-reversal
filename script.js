// start of script.js

function reverseString(String){
  const reverse = String.split("").reverse().join("");
  return reverse;
}

reverseString("hello");

console.log(reverseString("racecar")); // Output: "racecar"

// end of script.js