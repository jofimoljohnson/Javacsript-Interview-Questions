// Question 15: Write a JavaScript program to reverse an array without using the reverse() method.




let arr = [1, 2, 3, 4, 5];

let reversed = [];

for (let i = arr.length - 1; i >= 0; i--) {
  reversed.push(arr[i]);
}

console.log(reversed);


// Output:
// [5, 4, 3, 2, 1]


// Malayalam Explanation:

// ഒരു Array-യിലെ elements reverse order-ൽ ആക്കാനാണ് ഈ program ഉപയോഗിക്കുന്നത്.
// - reversed = [] ഉപയോഗിച്ച് empty array ഉണ്ടാക്കുന്നു.
// - arr.length - 1 ഉപയോഗിച്ച് അവസാനത്തെ index കണ്ടെത്തുന്നു.
// - for loop അവസാനത്തെ index മുതൽ 0 വരെ പ്രവർത്തിക്കുന്നു.
// - push() ഉപയോഗിച്ച് ഓരോ element-ഉം പുതിയ array-ലേക്ക് ചേർക്കുന്നു.
// - അവസാനം reversed array print ചെയ്യുന്നു.
// Interview Tip: reverse() method ഉപയോഗിക്കാതെ array reverse ചെയ്യാൻ reverse for loop ഉപയോഗിക്കാം.