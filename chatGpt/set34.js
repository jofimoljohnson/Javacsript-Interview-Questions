// Question 34: Write a JavaScript program to find the difference between the largest and smallest elements in an array.



let arr = [10, 25, 5, 40, 15];

let largest = arr[0];
let smallest = arr[0];

for (let i = 1; i < arr.length; i++) {
  if (arr[i] > largest) {
    largest = arr[i];
  }

  if (arr[i] < smallest) {
    smallest = arr[i];
  }
}

let difference = largest - smallest;

console.log("Difference:", difference);


// Output:
// Difference: 35


// Malayalam Explanation:

// ഒരു Array-യിലെ ഏറ്റവും വലിയ number-ഉം ഏറ്റവും ചെറിയ number-ഉം തമ്മിലുള്ള വ്യത്യാസം കണ്ടെത്താനാണ് ഈ program ഉപയോഗിക്കുന്നത്.
// - largest ആദ്യത്തെ element ആയി initialize ചെയ്യുന്നു.
// - smallest ആദ്യത്തെ element ആയി initialize ചെയ്യുന്നു.
// - for loop ഉപയോഗിച്ച് ഓരോ element-ഉം പരിശോധിക്കുന്നു.
// - വലിയ number കിട്ടുമ്പോൾ largest update ചെയ്യുന്നു.
// - ചെറിയ number കിട്ടുമ്പോൾ smallest update ചെയ്യുന്നു.
// - അവസാനം largest - smallest ചെയ്യുന്നു.
// Example:
// - Largest = 40
// - Smallest = 5
// - Difference = 40 - 5 = 35
// Interview Tip: ഒരേ loop ഉപയോഗിച്ച് largest, smallest രണ്ടും കണ്ടെത്താം.