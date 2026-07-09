let electronics = ["Laptop", "Mouse", "Keyboard"];
let accessories = ["Headphones", "Webcam"];

let cart = [...electronics, ...accessories];

console.log("Merged Cart:");
console.log(cart);

let updatedCart = [...cart, "Monitor"];

console.log("\nOriginal Cart:");
console.log(cart);

console.log("\nUpdated Cart:");
console.log(updatedCart);

function checkout(...products) {
    console.log("\nProducts Received:");
    console.log(products);

    console.log("Total Products:", products.length);
}

checkout(...updatedCart);