// Question 5: Write a JavaScript program to find the factorial of a number.



let num = 5;
let factorial = 1;

for (let i = 1; i <= num; i++) {
  factorial = factorial * i;
}

console.log("Factorial:", factorial);


// Output:
// Factorial: 120


// Malayalam Explanation:

// Factorial എന്നാൽ ഒരു number മുതൽ 1 വരെയുള്ള എല്ലാ positive integers-ഉം multiply ചെയ്യുന്നതാണ്.

// ഉദാഹരണം:

// 5! = 5 × 4 × 3 × 2 × 1 = 120
// - factorial = 1 എന്ന് initialize ചെയ്യുന്നു.
// - for loop 1 മുതൽ 5 വരെ പ്രവർത്തിക്കുന്നു.
// - ഓരോ iteration-ലും factorial-നെ i കൊണ്ട് multiply ചെയ്യുന്നു.
// - അവസാനം result print ചെയ്യുന്നു.
// Interview Tip: Factorial കണ്ടെത്താൻ സാധാരണയായി for loop ആണ് ഉപയോഗിക്കുന്നത്.