// Question 7: Write a JavaScript program to check whether a number is a Palindrome or not.

let num = 121;
let original = num;
let reverse = 0;

while (num > 0) {
  let digit = num % 10;
  reverse = reverse * 10 + digit;
  num = Math.floor(num / 10);
}

if (original === reverse) {
  console.log("Palindrome Number");
} else {
  console.log("Not a Palindrome Number");
}


// Output:
// Palindrome Number


// Malayalam Explanation:

// Palindrome എന്നത് മുന്നിൽനിന്നും പിന്നിൽനിന്നും വായിക്കുമ്പോൾ ഒരേപോലെ വരുന്ന number ആണ്.

// ഉദാഹരണങ്ങൾ:
// - 121 → Palindrome
// - madam → Palindrome (String example)
// - 123 → Not a Palindrome
// - 1331 → Palindrome
// - original variable-ൽ original number സൂക്ഷിക്കുന്നു.
// - while loop ഉപയോഗിച്ച് number reverse ചെയ്യുന്നു.
// - Original number-ഉം reversed number-ഉം === ഉപയോഗിച്ച് compare ചെയ്യുന്നു.
// - രണ്ടും തുല്യമാണെങ്കിൽ Palindrome.
// Interview Tip: Palindrome check ചെയ്യാൻ original value നഷ്ടപ്പെടാതെ മറ്റൊരു variable-ൽ സൂക്ഷിക്കണം.