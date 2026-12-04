// Question 17: Write a JavaScript program to remove duplicate elements from an array.



let arr = [1, 2, 3, 2, 4, 5, 3];

let unique = [];

for (let i = 0; i < arr.length; i++) {
  if (!unique.includes(arr[i])) {
    unique.push(arr[i]);
  }
}

console.log(unique);


// Output:
// [1, 2, 3, 4, 5]


// Malayalam Explanation:

// ഒരു Array-ൽ ആവർത്തിച്ച് വരുന്ന elements ഒഴിവാക്കി unique elements മാത്രം കണ്ടെത്താനാണ് ഈ program ഉപയോഗിക്കുന്നത്.
// - unique = [] ഉപയോഗിച്ച് empty array ഉണ്ടാക്കുന്നു.
// - for loop ഓരോ element-ഉം പരിശോധിക്കുന്നു.
// - includes() ഉപയോഗിച്ച് ആ element നേരത്തെ ഉണ്ടോ എന്ന് പരിശോധിക്കുന്നു.
// - ഇല്ലെങ്കിൽ push() ഉപയോഗിച്ച് unique array-ലേക്ക് ചേർക്കുന്നു.
// - അവസാനം duplicate ഇല്ലാത്ത array ലഭിക്കുന്നു.
// Interview Tip: Duplicate remove ചെയ്യാൻ includes() ഉപയോഗിക്കാം. Modern JavaScript-ൽ Set ഉപയോഗിച്ചും ചെയ്യാം.