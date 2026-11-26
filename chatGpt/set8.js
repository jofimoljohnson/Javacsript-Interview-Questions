// Question 8: Write a JavaScript program to find the sum of digits of a number.

let num = 1234;
let sum = 0;

while (num > 0) {
  let digit = num % 10;
  sum = sum + digit;
  num = Math.floor(num / 10);
}

console.log("Sum of digits:", sum);


// Output:
// Sum of digits: 10


// Malayalam Explanation:

// ഒരു number-ലെ എല്ലാ digits-ഉം കൂട്ടിച്ചേർക്കുന്നതാണ് Sum of Digits.

// ഉദാഹരണം:

// 1234 = 1 + 2 + 3 + 4 = 10
// - sum = 0 ഉപയോഗിച്ച് sum initialize ചെയ്യുന്നു.
// - num % 10 ഉപയോഗിച്ച് അവസാനത്തെ digit എടുക്കുന്നു.
// - sum + digit ഉപയോഗിച്ച് digit കൂട്ടിച്ചേർക്കുന്നു.
// - Math.floor(num / 10) ഉപയോഗിച്ച് അവസാനത്തെ digit remove ചെയ്യുന്നു.
// - Number 0 ആകുന്നതുവരെ loop പ്രവർത്തിക്കുന്നു.
// Interview Tip: Sum of digits കണ്ടെത്താൻ while loop, modulus (%), Math.floor() എന്നിവ ഉപയോഗിക്കാം.