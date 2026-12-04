// Question 19: Write a JavaScript program to find the second largest number in an array.




let arr = [10, 25, 8, 40, 15];

let largest = -Infinity;
let secondLargest = -Infinity;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] > largest) {
    secondLargest = largest;
    largest = arr[i];
  } else if (arr[i] > secondLargest && arr[i] !== largest) {
    secondLargest = arr[i];
  }
}

console.log("Second Largest:", secondLargest);


// Output:
// Second Largest: 25


// Malayalam Explanation:

// ഒരു Array-യിലെ രണ്ടാമത്തെ ഏറ്റവും വലിയ number കണ്ടെത്താനാണ് ഈ program ഉപയോഗിക്കുന്നത്.
// - largest ഏറ്റവും വലിയ number സൂക്ഷിക്കുന്നു.
// - secondLargest രണ്ടാമത്തെ വലിയ number സൂക്ഷിക്കുന്നു.
// - for loop ഉപയോഗിച്ച് ഓരോ element-ഉം പരിശോധിക്കുന്നു.
// - പുതിയ largest number കിട്ടിയാൽ പഴയ largest, secondLargest ആകുന്നു.
// - അല്ലെങ്കിൽ രണ്ടാമത്തെ വലിയ number ആണെങ്കിൽ secondLargest update ചെയ്യുന്നു.
// Example:

// [10, 25, 8, 40, 15]
// - Largest = 40
// - Second Largest = 25
// Interview Tip: -Infinity ഉപയോഗിക്കുന്നത് ഏത് negative number-നേക്കാളും ചെറിയ initial value ലഭിക്കാനാണ്.