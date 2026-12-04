// Question 38: Write a JavaScript program to find the power of a number without using Math.pow().



let base = 2;
let exponent = 3;
let result = 1;

for (let i = 1; i <= exponent; i++) {
  result = result * base;
}

console.log("Power:", result);


// Output:
// Power: 8


// Malayalam Explanation:

// ഒരു number-ന്റെ power കണ്ടെത്താനാണ് ഈ program ഉപയോഗിക്കുന്നത്.

// ഉദാഹരണം:

// \(2^3 = 2 \times 2 \times 2 = 8\)
// - base = 2 ആണ് അടിസ്ഥാന സംഖ്യ.
// - exponent = 3 ആണ് എത്ര തവണ multiply ചെയ്യണം എന്ന് സൂചിപ്പിക്കുന്നത്.
// - result = 1 ഉപയോഗിച്ച് result initialize ചെയ്യുന്നു.
// - for loop 3 തവണ പ്രവർത്തിക്കുന്നു.
// - ഓരോ തവണയും result * base ചെയ്യുന്നു.
// Interview Tip:
// - Base – ഏത് number-ന്റെ power ആണ് കണ്ടെത്തേണ്ടത്.
// - Exponent – എത്ര തവണ multiply ചെയ്യണം.
// - Math.pow(2, 3) ഉപയോഗിച്ചാലും ഇതേ result ലഭിക്കും.