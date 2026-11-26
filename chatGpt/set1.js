// Question 1: Write a JavaScript program to swap two numbers.

// Answer:


let a = 10;
let b = 20;

let temp = a;
a = b;
b = temp;

console.log("a =", a);
console.log("b =", b);


// Output:
// a = 20
// b = 10


// Malayalam Explanation:
// - ആദ്യം a = 10, b = 20.
// - temp എന്ന variable-ൽ a യുടെ value സൂക്ഷിക്കുന്നു.
// - പിന്നീട് b യുടെ value a യിലേക്ക് മാറ്റുന്നു.
// - അവസാനം temp യിലെ value b യിലേക്ക് മാറ്റുന്നു.
// ഇങ്ങനെ രണ്ട് numbers-ന്റെ values swap ചെയ്യാം.

// Interview Tip: ഈ question-ൽ temporary variable ഉപയോഗിച്ചാണ് swap ചെയ്യുന്നത്.