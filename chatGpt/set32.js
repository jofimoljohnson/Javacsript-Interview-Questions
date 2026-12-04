// Question 32: Write a JavaScript program to find the difference between two arrays.


let arr1 = [1, 2, 3, 4, 5];
let arr2 = [3, 4, 5, 6, 7];

let result = [];

for (let i = 0; i < arr1.length; i++) {
  if (!arr2.includes(arr1[i])) {
    result.push(arr1[i]);
  }
}

console.log(result);


// Output:
// [1, 2]


// Malayalam Explanation:

// ആദ്യത്തെ Array-ൽ ഉള്ളതും രണ്ടാമത്തെ Array-ൽ ഇല്ലാത്തതുമായ elements കണ്ടെത്താനാണ് ഈ program ഉപയോഗിക്കുന്നത്.
// - result = [] ഉപയോഗിച്ച് empty array ഉണ്ടാക്കുന്നു.
// - for loop ഉപയോഗിച്ച് arr1-ലെ ഓരോ element-ഉം പരിശോധിക്കുന്നു.
// - includes() ഉപയോഗിച്ച് ആ element arr2-ൽ ഉണ്ടോ എന്ന് പരിശോധിക്കുന്നു.
// - ! ഉപയോഗിക്കുന്നത് element ഇല്ലെങ്കിൽ condition true ആക്കാനാണ്.
// - push() ഉപയോഗിച്ച് result array-ലേക്ക് ചേർക്കുന്നു.
// Example:
// - Array 1: [1, 2, 3, 4, 5]
// - Array 2: [3, 4, 5, 6, 7]
// - Difference: [1, 2]
// Interview Tip: includes() + ! ഉപയോഗിച്ച് ഒരു array-ൽ ഇല്ലാത്ത elements കണ്ടെത്താം.