// Question 39: Write a JavaScript program to check whether a number is an Armstrong number or not.




let num = 153;
let original = num;
let sum = 0;

while (num > 0) {
  let digit = num % 10;
  sum += digit ** 3;
  num = Math.floor(num / 10);
}

if (sum === original) {
  console.log("Armstrong Number");
} else {
  console.log("Not an Armstrong Number");
}


// Output:
// Armstrong Number


// Malayalam Explanation:

// ഒരു number-ലെ ഓരോ digit-ന്റെയും cube കൂട്ടുമ്പോൾ original number തന്നെ ലഭിച്ചാൽ അതിനെ Armstrong Number എന്ന് പറയുന്നു. (മൂന്ന് അക്കമുള്ള numbers-ന്റെ ഉദാഹരണം.)

// ഉദാഹരണം:

// 153 = 1³ + 5³ + 3³

// = 1 + 125 + 27

// = 153
// - original ഉപയോഗിച്ച് original number സൂക്ഷിക്കുന്നു.
// - % 10 ഉപയോഗിച്ച് അവസാനത്തെ digit എടുക്കുന്നു.
// - digit ** 3 ഉപയോഗിച്ച് digit-ന്റെ cube കണ്ടെത്തുന്നു.
// - sum-ലേക്ക് ഓരോ cube-ഉം കൂട്ടുന്നു.
// - അവസാനം sum-ഉം original-ഉം compare ചെയ്യുന്നു.
// Interview Tip:
// - % – Last digit കണ്ടെത്താൻ.
// - Math.floor() – Last digit remove ചെയ്യാൻ.
// - ** – Power കണ്ടെത്താൻ.