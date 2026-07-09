let movies = ["Leo", "Jailer", "Vikram", "Master"];

console.log("Original Movies:");
console.log(movies);

movies.push("KGF", "Pushpa");
console.log("\nAfter push():");
console.log(movies);

movies.pop();
console.log("\nAfter pop():");
console.log(movies);

movies.shift();
console.log("\nAfter shift():");
console.log(movies);

movies.unshift("Coolie");
console.log("\nAfter unshift():");
console.log(movies);

movies.splice(2, 1, "Thug Life");
console.log("\nAfter splice():");
console.log(movies);

let ratings = [4.5, 3.8, 4.9, 4.2, 5.0];

ratings.sort((a, b) => b - a);
console.log("\nRatings (Descending):");
console.log(ratings);

let movieName = "Jailer";

if (movies.includes(movieName)) {
    console.log(`\n${movieName} is available.`);
} else {
    console.log(`\n${movieName} is not available.`);
}