// Question 23: Write a JavaScript program to count the number of words in a string.




let str = "JavaScript is a programming language";

let words = str.trim().split(/\s+/);

console.log("Word Count:", words.length);


// Output:
// Word Count: 5


// Malayalam Explanation:

// ഒരു String-ൽ എത്ര words ഉണ്ടെന്ന് കണ്ടെത്താനാണ് ഈ program ഉപയോഗിക്കുന്നത്.
// - trim() ഉപയോഗിച്ച് തുടക്കത്തിലെയും അവസാനത്തിലെയും extra spaces remove ചെയ്യുന്നു.
// - split(/\s+/) ഉപയോഗിച്ച് spaces അടിസ്ഥാനമാക്കി string-നെ words ആയി split ചെയ്യുന്നു.
// - length ഉപയോഗിച്ച് ആകെ words-ന്റെ എണ്ണം കണ്ടെത്തുന്നു.
// Example:

// "JavaScript is very easy"

// Words:
// 1. JavaScript
// 2. is
// 3. very
// 4. easy
// Total = 4

// Interview Tip:
// - trim() – Extra spaces remove ചെയ്യുന്നു.
// - split() – String-നെ array ആക്കുന്നു.
// - length – Elements-ന്റെ എണ്ണം കണ്ടെത്തുന്നു.