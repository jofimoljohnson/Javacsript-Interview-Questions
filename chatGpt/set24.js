// Question 24: Write a JavaScript program to find the first non-repeating character in a string.




let str = "aabbcde";

for (let i = 0; i < str.length; i++) {
  if (str.indexOf(str[i]) === str.lastIndexOf(str[i])) {
    console.log("First non-repeating character:", str[i]);
    break;
  }
}


// Output:
// First non-repeating character: c


// Malayalam Explanation:

// ഒരു String-ൽ ഒരിക്കൽ മാത്രം വരുന്ന ആദ്യത്തെ character കണ്ടെത്താനാണ് ഈ program ഉപയോഗിക്കുന്നത്.
// - for loop ഓരോ character-ഉം പരിശോധിക്കുന്നു.
// - indexOf() character ആദ്യമായി വരുന്ന index നൽകുന്നു.
// - lastIndexOf() character അവസാനമായി വരുന്ന index നൽകുന്നു.
// - രണ്ടിന്റെയും index തുല്യമാണെങ്കിൽ ആ character ഒരിക്കൽ മാത്രമേ വന്നിട്ടുള്ളൂ.
// - break ഉപയോഗിച്ച് loop നിർത്തുന്നു.
// Example:

// "aabbcde"
// - a → 2 times
// - b → 2 times
// - c → 1 time
// - d → 1 time
// - e → 1 time
// First non-repeating character = c

// Interview Tip:
// - indexOf() – First occurrence.
// - lastIndexOf() – Last occurrence.
// - break – Loop stop ചെയ്യുന്നു.