// Question 14: Write a JavaScript program to find the sum of all elements in an array.



let arr = [10, 20, 30, 40, 50];

let sum = 0;

for (let i = 0; i < arr.length; i++) {
  sum = sum + arr[i];
}

console.log("Sum:", sum);


// Output:
// Sum: 150


// Malayalam Explanation:

// ഒരു Array-ൽ ഉള്ള എല്ലാ numbers-ഉം കൂട്ടിച്ചേർക്കാനാണ് ഈ program ഉപയോഗിക്കുന്നത്.
// - sum = 0 ഉപയോഗിച്ച് sum initialize ചെയ്യുന്നു.
// - for loop array-യിലെ ഓരോ element-ഉം എടുക്കുന്നു.
// - sum = sum + arr[i] ഉപയോഗിച്ച് ഓരോ number-ഉം കൂട്ടിച്ചേർക്കുന്നു.
// - അവസാനം total sum print ചെയ്യുന്നു.
// Example:

// 10 + 20 + 30 + 40 + 50 = 150

// Interview Tip: Array elements കൂട്ടാൻ for loop ഉപയോഗിക്കാം. reduce() method ഉപയോഗിച്ചും ഇതേ കാര്യം ചെയ്യാം.