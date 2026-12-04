// Question 13: Write a JavaScript program to find the smallest element in an array.


let arr = [10, 25, 8, 40, 15];

let smallest = arr[0];

for (let i = 1; i < arr.length; i++) {
  if (arr[i] < smallest) {
    smallest = arr[i];
  }
}

console.log("Smallest element:", smallest);


// Output:
// Smallest element: 8


// Malayalam Explanation:

// ഒരു Array-ൽ ഉള്ള ഏറ്റവും ചെറിയ number കണ്ടെത്താനാണ് ഈ program ഉപയോഗിക്കുന്നത്.
// - smallest = arr[0] ഉപയോഗിച്ച് ആദ്യത്തെ element smallest ആയി എടുക്കുന്നു.
// - for loop ഉപയോഗിച്ച് ബാക്കിയുള്ള elements പരിശോധിക്കുന്നു.
// - arr[i] < smallest ആണെങ്കിൽ smallest update ചെയ്യുന്നു.
// - അവസാനം smallest number print ചെയ്യുന്നു.
// Interview Tip: Largest കണ്ടെത്താൻ > ഉപയോഗിക്കുമ്പോൾ smallest കണ്ടെത്താൻ < ഉപയോഗിക്കുന്നു.