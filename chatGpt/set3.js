// Question 3: Write a JavaScript program to check whether a number is even or odd.

let num = 7;

if (num % 2 === 0) {
  console.log("Even Number");
} else {
  console.log("Odd Number");
}


// Output:
// Odd Number


// Malayalam Explanation:
// - % എന്നത് Modulus operator ആണ്. ഇത് remainder കണ്ടെത്താൻ ഉപയോഗിക്കുന്നു.
// - ഒരു number-നെ 2 കൊണ്ട് divide ചെയ്യുമ്പോൾ remainder 0 ആണെങ്കിൽ Even Number.
// - Remainder 1 ആണെങ്കിൽ Odd Number.
// Example:
// - 10 % 2 = 0 → Even
// - 7 % 2 = 1 → Odd
// Interview Tip: Even or Odd check ചെയ്യാൻ Modulus (%) operator ഉപയോഗിക്കുന്നു.