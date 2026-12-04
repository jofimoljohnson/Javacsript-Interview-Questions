// Question 25: Write a JavaScript program to check whether two strings are anagrams or not.




let str1 = "listen";
let str2 = "silent";

let a = str1.split("").sort().join("");
let b = str2.split("").sort().join("");

if (a === b) {
  console.log("Anagram");
} else {
  console.log("Not Anagram");
}


// Output:
// Anagram


// Malayalam Explanation:

// രണ്ട് Strings-ലും ഒരേ characters ഒരേ എണ്ണത്തിൽ ഉണ്ടെങ്കിലും അവയുടെ order വ്യത്യസ്തമായിരിക്കാം. അങ്ങനെയുള്ളവയാണ് Anagrams.

// ഉദാഹരണം:
// - listen → silent (Anagram)
// - heart → earth (Anagram)
// - hello → world (Not Anagram)
// - split("") – String-നെ ഓരോ character ആയിട്ട് Array ആക്കുന്നു.
// - sort() – Characters alphabetical order-ൽ ക്രമീകരിക്കുന്നു.
// - join("") – Array-യെ വീണ്ടും String ആക്കുന്നു.
// - === – രണ്ട് Strings compare ചെയ്യുന്നു.
// Interview Tip: Anagram check ചെയ്യാൻ split(), sort(), join() methods ഉപയോഗിക്കാം.