// Question 16: Write a JavaScript program to find duplicate elements in an array.



let arr = [1, 2, 3, 2, 4, 5, 3];

let duplicates = [];

for (let i = 0; i < arr.length; i++) {
  if (arr.indexOf(arr[i]) !== i && !duplicates.includes(arr[i])) {
    duplicates.push(arr[i]);
  }
}

console.log("Duplicate elements:", duplicates);


// Output:
// Duplicate elements: [2, 3]


// Malayalam Explanation:

// ഒരു Array-ൽ ഒന്നിലധികം തവണ വരുന്ന elements കണ്ടെത്താനാണ് ഈ program ഉപയോഗിക്കുന്നത്.
// - duplicates = [] ഉപയോഗിച്ച് empty array ഉണ്ടാക്കുന്നു.
// - for loop ഉപയോഗിച്ച് ഓരോ element-ഉം പരിശോധിക്കുന്നു.
// - indexOf() ഒരു element ആദ്യമായി വരുന്ന index നൽകുന്നു.
// - arr.indexOf(arr[i]) !== i ആണെങ്കിൽ ആ element നേരത്തെ വന്നിട്ടുണ്ട്.
// - includes() ഉപയോഗിച്ച് duplicate വീണ്ടും ചേർക്കുന്നത് ഒഴിവാക്കുന്നു.
// - push() ഉപയോഗിച്ച് duplicate elements പുതിയ array-ലേക്ക് ചേർക്കുന്നു.
// Interview Tip:
// - indexOf() – ഒരു element-ന്റെ ആദ്യത്തെ index കണ്ടെത്തുന്നു.
// - includes() – ഒരു element array-ൽ ഉണ്ടോ എന്ന് പരിശോധിക്കുന്നു.
// - push() – പുതിയ element ചേർക്കുന്നു.