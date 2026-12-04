// Question 27: Write a JavaScript program to find the missing number in an array.


let arr = [1, 2, 3, 5, 6];

let n = 6;

let total = (n * (n + 1)) / 2;

let sum = 0;

for (let i = 0; i < arr.length; i++) {
  sum += arr[i];
}

let missing = total - sum;

console.log("Missing Number:", missing);


// Output:
// Missing Number: 4


// Malayalam Explanation:

// 1 മുതൽ 6 വരെയുള്ള numbers-ൽ ഒരു number missing ആണെങ്കിൽ അത് കണ്ടെത്താനാണ് ഈ program.
// - n = 6 എന്നത് അവസാനത്തെ number ആണ്.
// - (n * (n + 1)) / 2 ഉപയോഗിച്ച് 1 മുതൽ 6 വരെയുള്ള numbers-ന്റെ total sum കണ്ടെത്തുന്നു.
// - for loop ഉപയോഗിച്ച് array-യിലെ numbers കൂട്ടുന്നു.
// - Total sum-ൽ നിന്ന് array sum കുറയ്ക്കുന്നു.
// - കിട്ടുന്ന answer ആണ് missing number.
// Example:

// Expected: 1 + 2 + 3 + 4 + 5 + 6 = 21

// Array sum: 1 + 2 + 3 + 5 + 6 = 17

// Missing: 21 - 17 = 4

// Interview Tip: ഈ method തുടർച്ചയായ positive integers-ൽ ഒരു number മാത്രം missing ആയിരിക്കുമ്പോഴാണ് ഉപയോഗിക്കുന്നത്.