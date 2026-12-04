// Question 12: Write a JavaScript program to find the largest element in an array.



let arr = [10, 25, 8, 40, 15];

let largest = arr[0];

for (let i = 1; i < arr.length; i++) {
  if (arr[i] > largest) {
    largest = arr[i];
  }
}

console.log("Largest element:", largest);


// Output:
// Largest element: 40


// Malayalam Explanation:

// ഒരു Array-ൽ ഉള്ള ഏറ്റവും വലിയ number കണ്ടെത്താനാണ് ഈ program ഉപയോഗിക്കുന്നത്.
// - arr എന്ന array-ൽ numbers സൂക്ഷിക്കുന്നു.
// - largest = arr[0] ഉപയോഗിച്ച് ആദ്യത്തെ element largest ആയി എടുക്കുന്നു.
// - for loop ഉപയോഗിച്ച് ബാക്കിയുള്ള elements പരിശോധിക്കുന്നു.
// - arr[i] > largest ആണെങ്കിൽ largest update ചെയ്യുന്നു.
// - അവസാനം largest number print ചെയ്യുന്നു.
// Interview Tip: Array-യിലെ largest element കണ്ടെത്താൻ for loop ഉപയോഗിച്ച് ഓരോ element-ഉം compare ചെയ്യാം.