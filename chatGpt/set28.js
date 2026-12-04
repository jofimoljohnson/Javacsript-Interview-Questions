// Question 28: Write a JavaScript program to merge two arrays without duplicates.



let arr1 = [1, 2, 3, 4];
let arr2 = [3, 4, 5, 6];

let merged = [...arr1, ...arr2];

let result = [...new Set(merged)];

console.log(result);


// Output:
// [1, 2, 3, 4, 5, 6]


// Malayalam Explanation:

// രണ്ട് Arrays ഒന്നാക്കി, അതിലെ duplicate elements ഒഴിവാക്കാനാണ് ഈ program ഉപയോഗിക്കുന്നത്.
// - ...arr1 – ആദ്യത്തെ array-യിലെ elements എടുക്കുന്നു.
// - ...arr2 – രണ്ടാമത്തെ array-യിലെ elements എടുക്കുന്നു.
// - ... Spread operator ഉപയോഗിച്ച് രണ്ട് arrays merge ചെയ്യുന്നു.
// - new Set() duplicate elements ഒഴിവാക്കുന്നു.
// - വീണ്ടും [...] ഉപയോഗിച്ച് Set-നെ Array ആക്കുന്നു.
// Interview Tip:
// - Spread operator (...) – Arrays merge ചെയ്യാൻ.
// - Set – Duplicate values ഒഴിവാക്കാൻ.