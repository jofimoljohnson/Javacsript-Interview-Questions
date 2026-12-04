// Question 18: Write a JavaScript program to count the frequency of each element in an array.


let arr = [1, 2, 2, 3, 3, 3, 4];

let frequency = {};

for (let i = 0; i < arr.length; i++) {
  let num = arr[i];

  if (frequency[num]) {
    frequency[num]++;
  } else {
    frequency[num] = 1;
  }
}

console.log(frequency);


// Output:
// {
//   1: 1,
//   2: 2,
//   3: 3,
//   4: 1
// }


// Malayalam Explanation:

// ഒരു Array-യിലെ ഓരോ element-ഉം എത്ര തവണ വരുന്നുണ്ടെന്ന് കണ്ടെത്താനാണ് ഈ program ഉപയോഗിക്കുന്നത്.
// - frequency = {} ഉപയോഗിച്ച് empty object ഉണ്ടാക്കുന്നു.
// - for loop ഓരോ element-ഉം പരിശോധിക്കുന്നു.
// - frequency[num] ഉണ്ടെങ്കിൽ count ++ ഉപയോഗിച്ച് കൂട്ടുന്നു.
// - ഇല്ലെങ്കിൽ അതിന്റെ count 1 ആയി നൽകുന്നു.
// - അവസാനം ഓരോ element-ന്റെയും frequency ലഭിക്കുന്നു.
// Interview Tip:
// - Object ഉപയോഗിച്ച് frequency count ചെയ്യാം.
// - ++ ഉപയോഗിച്ച് count കൂട്ടാം.
// - ഇത് വളരെ common ആയ JavaScript coding interview question ആണ്.
// Next എന്ന് പറഞ്ഞാൽ Question 19 തരാം.