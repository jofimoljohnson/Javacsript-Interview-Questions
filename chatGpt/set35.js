// Question 35: Write a JavaScript program to check whether a string contains only digits.

let str = "123456";

let isDigit = true;

for (let i = 0; i < str.length; i++) {
  if (str[i] < "0" || str[i] > "9") {
    isDigit = false;
    break;
  }
}

if (isDigit) {
  console.log("String contains only digits");
} else {
  console.log("String contains non-digit characters");
}


// Output:
// String contains only digits


// Malayalam Explanation:

// ഒരു String-ൽ numbers മാത്രമാണോ ഉള്ളതെന്ന് പരിശോധിക്കാനാണ് ഈ program ഉപയോഗിക്കുന്നത്.
// - isDigit = true എന്ന് initialize ചെയ്യുന്നു.
// - for loop ഓരോ character-ഉം പരിശോധിക്കുന്നു.
// - Character 0-നും 9-നും ഇടയിൽ അല്ലെങ്കിൽ അത് digit അല്ല.
// - അപ്പോൾ isDigit = false ആക്കുന്നു.
// - break ഉപയോഗിച്ച് loop നിർത്തുന്നു.
// - അവസാനം result print ചെയ്യുന്നു.
// Example:
// - "12345" → Only digits
// - "123abc" → Contains non-digit characters
// - "9876" → Only digits
// Interview Tip: JavaScript-ൽ characters compare ചെയ്ത് digit ആണോ എന്ന് പരിശോധിക്കാം.