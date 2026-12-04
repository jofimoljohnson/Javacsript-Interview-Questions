// Question 29: Write a JavaScript program to sort an array in ascending order without using sort().


let arr = [5, 2, 8, 1, 3];

for (let i = 0; i < arr.length; i++) {
  for (let j = 0; j < arr.length - 1 - i; j++) {
    if (arr[j] > arr[j + 1]) {
      let temp = arr[j];
      arr[j] = arr[j + 1];
      arr[j + 1] = temp;
    }
  }
}

console.log(arr);


// Output:
// [1, 2, 3, 5, 8]


// Malayalam Explanation:

// ഒരു Array-യിലെ numbers ചെറിയതിൽ നിന്ന് വലിയതിലേക്ക് ക്രമീകരിക്കാനാണ് ഈ program ഉപയോഗിക്കുന്നത്.

// ഇതിനെ Bubble Sort എന്നാണ് പറയുന്നത്.
// - രണ്ട് for loops ഉപയോഗിക്കുന്നു.
// - arr[j] > arr[j + 1] ആണെങ്കിൽ അടുത്തുള്ള രണ്ട് numbers compare ചെയ്യുന്നു.
// - ആദ്യത്തെ number വലുതാണെങ്കിൽ രണ്ടും swap ചെയ്യുന്നു.
// - ഇങ്ങനെ ആവർത്തിച്ച് array ascending order-ൽ ക്രമീകരിക്കുന്നു.
// Example:

// [5, 2, 8, 1, 3]

// Sorted Array: [1, 2, 3, 5, 8]

// Interview Tip:

// Bubble Sort ഉപയോഗിച്ച് sorting ചെയ്യുമ്പോൾ രണ്ട് nested loops ആണ് പ്രധാനമായും ഉപയോഗിക്കുന്നത്.