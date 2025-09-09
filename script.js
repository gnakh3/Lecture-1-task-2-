let varietyFruits = "Apple, Banana, Grape, Mango, Orange"


//  1. Print the **length** of the string.
console.log("What is total number of letters?", varietyFruits.length);

// 2. Convert the string to **uppercase** and print it.

console.log("mkacrad dawerili xilebi", varietyFruits.toUpperCase());

//   3. Convert the string to **lowercase** and print it.

console.log("lmombierad dawerili xilebi", varietyFruits.toLowerCase());

// 4. Convert the string into an **array of fruits** (split by comma) and print the array.

console.log("mosavali",varietyFruits.split(","));

// 5. Replace `"Banana"` with `"Strawberry"` in the string and print it.

let replacedFruits = varietyFruits.replace("Banana", "Strawberry")

console.log("axali tavari", replacedFruits);

// 6. Use a **ternary operator** to check if the string contains `"Grape"`:

replacedFruits.includes("Grape") ? console.log("Grape is in the list") : console.log("Grape is not in the list(shesha arari)");

// 7. nikas gamowvevebi 

let gamowveva = varietyFruits.repeat(2)
console.log(gamowveva);