// Question 36: Write a JavaScript program to find the factorial of a number using recursion.


function factorial(num) {
  if (num === 0 || num === 1) {
    return 1;
  }

  return num * factorial(num - 1);
}

console.log(factorial(5));


// Output:
// 120


// Malayalam Explanation:

// ഒരു function സ്വയം തന്നെ വീണ്ടും വിളിക്കുന്ന രീതിയാണ് Recursion.
// - factorial(5) function call ചെയ്യുന്നു.
// - num === 0 || num === 1 ആണ് stopping condition (Base Case).
// - Base case true ആകുമ്പോൾ 1 return ചെയ്യുന്നു.
// - അല്ലെങ്കിൽ num * factorial(num - 1) execute ചെയ്യുന്നു.
// - ഇങ്ങനെ function വീണ്ടും വീണ്ടും call ചെയ്ത് factorial കണ്ടെത്തുന്നു.
// Dry Run:
// factorial(5)
// = 5 * factorial(4)
// = 5 * 4 * factorial(3)
// = 5 * 4 * 3 * factorial(2)
// = 5 * 4 * 3 * 2 * factorial(1)
// = 5 * 4 * 3 * 2 * 1
// = 120


// Interview Tip:

// Recursion-ൽ പ്രധാനപ്പെട്ട രണ്ട് കാര്യങ്ങൾ:
// 1. Base Case – Recursion നിർത്താനുള്ള condition.
// 2. Recursive Call – Function സ്വയം വീണ്ടും call ചെയ്യുന്നത്.