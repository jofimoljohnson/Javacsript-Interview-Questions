

// Question 4: Write a JavaScript program to find the largest of three numbers.


let a = 10;
let b = 25;
let c = 15;

if (a > b && a > c) {
  console.log("a is largest");
} else if (b > a && b > c) {
  console.log("b is largest");
} else {
  console.log("c is largest");
}


// Output:
// b is largest


// Malayalam Explanation:
// - മൂന്ന് numbers ആണ് ഇവിടെ എടുത്തിരിക്കുന്നത്.
// - && (AND operator) ഉപയോഗിച്ച് രണ്ട് conditions ഒരുമിച്ച് check ചെയ്യുന്നു.
// - if ഉപയോഗിച്ച് ആദ്യത്തെ number ഏറ്റവും വലുതാണോ എന്ന് പരിശോധിക്കുന്നു.
// - else if ഉപയോഗിച്ച് രണ്ടാമത്തെ number പരിശോധിക്കുന്നു.
// - രണ്ടും ശരിയല്ലെങ്കിൽ else execute ചെയ്യും.