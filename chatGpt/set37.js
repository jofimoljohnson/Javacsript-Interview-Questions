// Question 37: Write a JavaScript program to find the sum of numbers using recursion.


function sum(num) {
  if (num === 0) {
    return 0;
  }

  return num + sum(num - 1);
}

console.log(sum(5));


// Output:
// 15


// Malayalam Explanation:

// Recursion ഉപയോഗിച്ച് 1 മുതൽ ഒരു number വരെയുള്ള എല്ലാ numbers-ഉം കൂട്ടിച്ചേർക്കാനാണ് ഈ program.
// - sum(5) function call ചെയ്യുന്നു.
// - num === 0 ആണ് Base Case.
// - num zero ആകുമ്പോൾ 0 return ചെയ്യുന്നു.
// - അല്ലെങ്കിൽ num + sum(num - 1) execute ചെയ്യുന്നു.
// - Function വീണ്ടും വീണ്ടും സ്വയം call ചെയ്യുന്നു.
// Dry Run:
// sum(5)
// = 5 + sum(4)
// = 5 + 4 + sum(3)
// = 5 + 4 + 3 + sum(2)
// = 5 + 4 + 3 + 2 + sum(1)
// = 5 + 4 + 3 + 2 + 1 + sum(0)
// = 15


// Interview Tip: Recursion ഉപയോഗിക്കുമ്പോൾ Base Case നിർബന്ധമാണ്. അല്ലെങ്കിൽ function തുടർച്ചയായി call ചെയ്യപ്പെടും.