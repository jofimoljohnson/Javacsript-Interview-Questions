// Question 9: Write a JavaScript program to check whether a number is prime or not.


let num = 7;
let isPrime = true;

if (num <= 1) {
  isPrime = false;
} else {
  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      isPrime = false;
      break;
    }
  }
}

if (isPrime) {
  console.log("Prime Number");
} else {
  console.log("Not a Prime Number");
}


// Output:
// Prime Number


// Malayalam Explanation:

// Prime Number എന്നാൽ 1-നും ആ number-നും മാത്രം പൂർണ്ണമായി divide ചെയ്യാൻ കഴിയുന്ന number ആണ്.

// ഉദാഹരണങ്ങൾ:
// - 2 → Prime
// - 3 → Prime
// - 5 → Prime
// - 7 → Prime
// - 8 → Not Prime
// - 9 → Not Prime
// - isPrime = true എന്ന് ആദ്യം നൽകുന്നു.
// - num <= 1 ആണെങ്കിൽ Prime അല്ല.
// - for loop ഉപയോഗിച്ച് 2 മുതൽ number-ന്റെ തൊട്ടുമുമ്പ് വരെയുള്ള സംഖ്യകൾ കൊണ്ട് divide ചെയ്ത് നോക്കുന്നു.
// - Remainder 0 ആണെങ്കിൽ അത് Prime അല്ല.
// - break ഉപയോഗിച്ച് loop നിർത്തുന്നു.
// Interview Tip: Prime number check ചെയ്യാൻ Modulus (%) operator ഉപയോഗിക്കാം.