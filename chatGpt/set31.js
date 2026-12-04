// Question 31: Write a JavaScript program to move all zeros to the end of an array.



let arr = [0, 1, 0, 3, 12];

let result = [];
let zeros = [];

for (let i = 0; i < arr.length; i++) {
  if (arr[i] === 0) {
    zeros.push(arr[i]);
  } else {
    result.push(arr[i]);
  }
}

result = [...result, ...zeros];

console.log(result);


// Output:
// [1, 3, 12, 0, 0]


// Malayalam Explanation:

// ഒരു Array-യിലെ എല്ലാ zeros-ഉം അവസാനത്തേക്ക് മാറ്റാനാണ് ഈ program ഉപയോഗിക്കുന്നത്.
// - result = [] ഉപയോഗിച്ച് non-zero numbers സൂക്ഷിക്കുന്നു.
// - zeros = [] ഉപയോഗിച്ച് zero values സൂക്ഷിക്കുന്നു.
// - for loop ഓരോ element-ഉം പരിശോധിക്കുന്നു.
// - Element 0 ആണെങ്കിൽ zeros array-ലേക്ക് ചേർക്കുന്നു.
// - അല്ലെങ്കിൽ result array-ലേക്ക് ചേർക്കുന്നു.
// - Spread operator ഉപയോഗിച്ച് രണ്ട് arrays merge ചെയ്യുന്നു.
// Interview Tip:
// - === – Strict comparison.
// - push() – Array-ലേക്ക് element ചേർക്കുന്നു.
// - Spread operator (...) – Arrays merge ചെയ്യുന്നു.