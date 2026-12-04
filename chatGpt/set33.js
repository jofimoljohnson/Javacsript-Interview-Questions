// Question 33: Write a JavaScript program to find the average of array elements.


let arr = [10, 20, 30, 40, 50];

let sum = 0;

for (let i = 0; i < arr.length; i++) {
  sum += arr[i];
}

let average = sum / arr.length;

console.log("Average:", average);


// Output:
// Average: 30


// Malayalam Explanation:

// ഒരു Array-യിലെ എല്ലാ numbers-ന്റെയും ശരാശരി (Average) കണ്ടെത്താനാണ് ഈ program ഉപയോഗിക്കുന്നത്.
// - sum = 0 ഉപയോഗിച്ച് total initialize ചെയ്യുന്നു.
// - for loop ഉപയോഗിച്ച് എല്ലാ elements-ഉം കൂട്ടുന്നു.
// - arr.length ഉപയോഗിച്ച് ആകെ elements എണ്ണം കണ്ടെത്തുന്നു.
// - Total sum-നെ elements എണ്ണത്തിൽ divide ചെയ്യുന്നു.
// - അവസാനം average print ചെയ്യുന്നു.
// Formula:

// Average = Total Sum / Number of Elements

// Example:

// (10 + 20 + 30 + 40 + 50) / 5 = 30

// Interview Tip: Array average കണ്ടെത്താൻ sum ഉം length ഉം പ്രധാനമാണ്.