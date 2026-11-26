// Question 10: Write a JavaScript program to print the Fibonacci series.



let n = 10;

let a = 0;
let b = 1;

for (let i = 0; i < n; i++) {
  console.log(a);

  let next = a + b;
  a = b;
  b = next;
}


// Output:
// 0
// 1
// 1
// 2
// 3
// 5
// 8
// 13
// 21
// 34


// Malayalam Explanation:

// Fibonacci Series എന്നത് അടുത്ത number ലഭിക്കുന്നത് അതിന് മുമ്പുള്ള രണ്ട് numbers കൂട്ടിച്ചേർത്തിട്ടാണ്.

// ഉദാഹരണം:

// 0, 1, 1, 2, 3, 5, 8, 13...
// - a = 0, b = 1 എന്ന് initialize ചെയ്യുന്നു.
// - a + b ഉപയോഗിച്ച് അടുത്ത number കണ്ടെത്തുന്നു.
// - a = b ഉപയോഗിച്ച് a update ചെയ്യുന്നു.
// - b = next ഉപയോഗിച്ച് b update ചെയ്യുന്നു.
// - for loop 10 തവണ പ്രവർത്തിക്കുന്നു.
// Interview Tip: Fibonacci series സാധാരണയായി for loop ഉപയോഗിച്ച് solve ചെയ്യാം.