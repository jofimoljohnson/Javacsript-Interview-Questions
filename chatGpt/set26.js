// Question 26: Write a JavaScript program to capitalize the first letter of each word in a string.





let str = "javascript is easy to learn";

let result = str
  .split(" ")
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");

console.log(result);


// Output:
// Javascript Is Easy To Learn


// Malayalam Explanation:

// ഒരു String-ലെ ഓരോ word-ന്റെയും ആദ്യത്തെ letter Capital ആക്കാനാണ് ഈ program ഉപയോഗിക്കുന്നത്.
// - split(" ") – String-നെ ഓരോ word ആയിട്ട് Array ആക്കുന്നു.
// - map() – ഓരോ word-ലും operation ചെയ്യുന്നു.
// - charAt(0) – ആദ്യത്തെ character എടുക്കുന്നു.
// - toUpperCase() – ആദ്യത്തെ character Capital ആക്കുന്നു.
// - slice(1) – ആദ്യത്തെ character ഒഴികെയുള്ള ബാക്കി ഭാഗം എടുക്കുന്നു.
// - join(" ") – എല്ലാ words-ഉം വീണ്ടും String ആക്കുന്നു.
// Interview Tip: ഈ question-ൽ split(), map(), charAt(), toUpperCase(), slice(), join() എന്നീ methods ആണ് പ്രധാനപ്പെട്ടത്.