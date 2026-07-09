let searchText = "   Laptop   ";

let product = "Gaming Laptop with RGB Keyboard";

let cleanedSearch = searchText.trim();

let keyword = cleanedSearch.toLowerCase();

let productLower = product.toLowerCase();

if (productLower.includes(keyword)) {
    console.log("Product Found");

    let highlightedProduct = product.replace(/Laptop/i, "**Laptop**");
    console.log("Highlighted Product:", highlightedProduct);
} else {
    console.log("Product Not Found");
}