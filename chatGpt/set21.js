// Question 21: Write a JavaScript program to count vowels in a string.



let str = "javascript";
let count = 0;

for (let i = 0; i < str.length; i++) {
  let char = str[i].toLowerCase();

  if (
    char === "a" ||
    char === "e" ||
    char === "i" ||
    char === "o" ||
    char === "u"
  ) {
    count++;
  }
}

console.log("Vowel Count:", count);


// Output:
// Vowel Count: 3


// Malayalam Explanation:

// ഒരു String-ൽ എത്ര vowels (a, e, i, o, u) ഉണ്ടെന്ന് കണ്ടെത്താനാണ് ഈ program ഉപയോഗിക്കുന്നത്.
// - count = 0 ഉപയോഗിച്ച് count initialize ചെയ്യുന്നു.
// - for loop ഓരോ character-ഉം പരിശോധിക്കുന്നു.
// - toLowerCase() ഉപയോഗിച്ച് character ചെറിയ അക്ഷരമാക്കുന്നു.
// - if condition ഉപയോഗിച്ച് അത് vowel ആണോ എന്ന് പരിശോധിക്കുന്നു.
// - Vowel ആണെങ്കിൽ count++ ഉപയോഗിച്ച് count കൂട്ടുന്നു.
// Interview Tip:
// - length – string-ലെ characters എണ്ണം കണ്ടെത്തുന്നു.
// - toLowerCase() – ചെറിയ അക്ഷരമാക്കുന്നു.
// - count++ – count ഒന്ന് കൂട്ടുന്നു.