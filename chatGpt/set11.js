// Question 11: Write a JavaScript program to count the number of digits in a number.


let num = 12345;
let count = 0;

while (num > 0) {
  count++;
  num = Math.floor(num / 10);
}

console.log("Number of digits:", count);


// Output:
// Number of digits: 5


// Malayalam Explanation:

// ഒരു number-ൽ എത്ര digits ഉണ്ടെന്ന് കണ്ടെത്താനാണ് ഈ program ഉപയോഗിക്കുന്നത്.
// - count = 0 ഉപയോഗിച്ച് count initialize ചെയ്യുന്നു.
// - while loop number 0 ആകുന്നതുവരെ പ്രവർത്തിക്കുന്നു.
// - ഓരോ iteration-ലും count++ ഉപയോഗിച്ച് count കൂട്ടുന്നു.
// - Math.floor(num / 10) ഉപയോഗിച്ച് അവസാനത്തെ digit remove ചെയ്യുന്നു.
// - അവസാനം total digits print ചെയ്യുന്നു.

// Example:
// - 123 → 3 digits
// - 56789 → 5 digits
// - 45 → 2 digits
// Interview Tip: count++ എന്നത് count = count + 1 എന്നതിന്റെ short form ആണ്.