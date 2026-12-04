// Question 40: Write a JavaScript program to find the GCD (Greatest Common Divisor) of two numbers.




let a = 12;
let b = 18;

while (b !== 0) {
  let temp = b;
  b = a % b;
  a = temp;
}

console.log("GCD:", a);


// Output:
// GCD: 6


// Malayalam Explanation:

// രണ്ട് numbers-നെയും remainder ഇല്ലാതെ divide ചെയ്യാൻ കഴിയുന്ന ഏറ്റവും വലിയ number ആണ് GCD.

// ഉദാഹരണം:

// 12-ന്റെ factors: 1, 2, 3, 4, 6, 12

// 18-ന്റെ factors: 1, 2, 3, 6, 9, 18

// Common factors: 1, 2, 3, 6

// GCD = 6
// - while (b !== 0) ഉപയോഗിച്ച് loop പ്രവർത്തിക്കുന്നു.
// - a % b ഉപയോഗിച്ച് remainder കണ്ടെത്തുന്നു.
// - temp ഉപയോഗിച്ച് പഴയ b value സൂക്ഷിക്കുന്നു.
// - Remainder zero ആകുന്നതുവരെ process ആവർത്തിക്കുന്നു.
// - അവസാനം a ആണ് GCD.
// Interview Tip: ഈ method-നെ Euclidean Algorithm എന്നാണ് വിളിക്കുന്നത്.