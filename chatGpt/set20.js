// Question 20: Write a JavaScript program to check whether a string is a palindrome or not.


let str = "madam";

let reversed = "";

for (let i = str.length - 1; i >= 0; i--) {
  reversed += str[i];
}

if (str === reversed) {
  console.log("Palindrome");
} else {
  console.log("Not a Palindrome");
}


// Output:
// Palindrome


// Malayalam Explanation:

// ഒരു String മുന്നിൽനിന്നും പിന്നിൽനിന്നും വായിക്കുമ്പോൾ ഒരേപോലെ ആണെങ്കിൽ അതിനെ Palindrome എന്ന് പറയുന്നു.

// ഉദാഹരണങ്ങൾ:
// - madam → Palindrome
// - malayalam → Palindrome
// - hello → Not a Palindrome
// - str variable-ൽ original string സൂക്ഷിക്കുന്നു.
// - reversed എന്ന empty string ഉണ്ടാക്കുന്നു.
// - Reverse for loop ഉപയോഗിച്ച് string reverse ചെയ്യുന്നു.
// - reversed += str[i] ഉപയോഗിച്ച് ഓരോ character-ഉം ചേർക്കുന്നു.
// - === ഉപയോഗിച്ച് രണ്ട് strings compare ചെയ്യുന്നു.
// Interview Tip: String reverse ചെയ്യാൻ reverse for loop ഉപയോഗിക്കാം.