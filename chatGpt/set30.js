// Question 30: Write a JavaScript program to find the intersection of two arrays.



let arr1 = [1, 2, 3, 4, 5];
let arr2 = [3, 4, 5, 6, 7];

let result = [];

for (let i = 0; i < arr1.length; i++) {
  if (arr2.includes(arr1[i]) && !result.includes(arr1[i])) {
    result.push(arr1[i]);
  }
}

console.log(result);


// Output:
// [3, 4, 5]


// Malayalam Explanation:

// രണ്ട് Arrays-ലും ഒരുപോലെ വരുന്ന elements കണ്ടെത്താനാണ് ഈ program ഉപയോഗിക്കുന്നത്.
// - result = [] ഉപയോഗിച്ച് empty array ഉണ്ടാക്കുന്നു.
// - for loop ഉപയോഗിച്ച് ആദ്യത്തെ array-യിലെ elements പരിശോധിക്കുന്നു.
// - includes() ഉപയോഗിച്ച് ആ element രണ്ടാമത്തെ array-ൽ ഉണ്ടോ എന്ന് പരിശോധിക്കുന്നു.
// - ഉണ്ടെങ്കിൽ push() ഉപയോഗിച്ച് result array-ലേക്ക് ചേർക്കുന്നു.
// - !result.includes() duplicate വരുന്നത് ഒഴിവാക്കുന്നു.
// Example:
// - Array 1: [1, 2, 3, 4, 5]
// - Array 2: [3, 4, 5, 6, 7]
// - Common elements: [3, 4, 5]
// Interview Tip:
// - includes() – Element ഉണ്ടോ എന്ന് പരിശോധിക്കുന്നു.
// - push() – Element ചേർക്കുന്നു.
// - ! – Condition reverse ചെയ്യുന്നു.