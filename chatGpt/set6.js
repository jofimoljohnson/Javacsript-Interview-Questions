// Question 6: Write a JavaScript program to reverse a number.



let num = 12345;
let reverse = 0;

while (num > 0) {
  let digit = num % 10;
  reverse = reverse * 10 + digit;
  num = Math.floor(num / 10);
}

console.log("Reversed Number:", reverse);


// Output:
// Reversed Number: 54321


// Malayalam Explanation:
// - num % 10 ഉപയോഗിച്ച് അവസാനത്തെ digit എടുക്കുന്നു.
// - reverse * 10 + digit ഉപയോഗിച്ച് reverse number ഉണ്ടാക്കുന്നു.
// - Math.floor(num / 10) ഉപയോഗിച്ച് അവസാനത്തെ digit remove ചെയ്യുന്നു.
// - while loop number 0 ആകുന്നതുവരെ പ്രവർത്തിക്കുന്നു.