// Question 22: Write a JavaScript program to reverse a string without using the reverse() method.


let str = "hello";
let reversed = "";

for (let i = str.length - 1; i >= 0; i--) {
  reversed += str[i];
}

console.log("Reversed String:", reversed);


// Output:
// Reversed String: olleh


// Malayalam Explanation:

// ഒരു String-ലെ characters reverse order-ൽ ആക്കാനാണ് ഈ program ഉപയോഗിക്കുന്നത്.
// - reversed = "" ഉപയോഗിച്ച് empty string ഉണ്ടാക്കുന്നു.
// - str.length - 1 ഉപയോഗിച്ച് അവസാനത്തെ index കണ്ടെത്തുന്നു.
// - Reverse for loop ഉപയോഗിച്ച് പിന്നിൽനിന്ന് മുന്നിലേക്ക് പോകുന്നു.
// - reversed += str[i] ഉപയോഗിച്ച് ഓരോ character-ഉം ചേർക്കുന്നു.
// - അവസാനം reversed string print ചെയ്യുന്നു.
// Interview Tip:
// += ഉപയോഗിച്ച് ഓരോ character-ഉം string-ലേക്ക് കൂട്ടിച്ചേർക്കാം.