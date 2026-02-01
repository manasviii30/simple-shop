const products = [
    { name: "Laptop", category: "Electronics", price: 600, rating: 4.5 },
    { name: "Smartphone", category: "Electronics", price: 400, rating: 4.3 },
    { name: "Headphones", category: "Electronics", price: 50, rating: 4.7 },
    { name: "Smartwatch", category: "Electronics", price: 120, rating: 4.2 },
    { name: "T-shirt", category: "Clothing", price: 20, rating: 4.0 },
    { name: "Jeans", category: "Clothing", price: 35, rating: 4.1 },
    { name: "Jacket", category: "Clothing", price: 60, rating: 4.4 },
    { name: "Sneakers", category: "Clothing", price: 50, rating: 4.3 },
    { name: "Coffee Maker", category: "Home Appliances", price: 80, rating: 4.2 },
    { name: "Blender", category: "Home Appliances", price: 40, rating: 3.9 },
    { name: "Microwave", category: "Home Appliances", price: 120, rating: 4.1 },
    { name: "Vacuum Cleaner", category: "Home Appliances", price: 150, rating: 4.3 },
    { name: "Novel - The Alchemist", category: "Books", price: 15, rating: 4.8 },
    { name: "Cooking Book", category: "Books", price: 20, rating: 4.5 },
    { name: "Science Textbook", category: "Books", price: 40, rating: 4.2 },
    { name: "Notebook Set", category: "Books", price: 10, rating: 4.0 },
    { name: "Sunglasses", category: "Accessories", price: 25, rating: 4.3 },
    { name: "Backpack", category: "Accessories", price: 45, rating: 4.4 },
    { name: "Watch", category: "Accessories", price: 100, rating: 4.5 },
    { name: "Wallet", category: "Accessories", price: 30, rating: 4.2 }
];

const colors = {
    "Electronics": "#cce5ff",
    "Clothing": "#d4edda",
    "Home Appliances": "#fff3cd",
    "Books": "#f8d7da",
    "Accessories": "#e2e3e5"
};

const categorySelect = document.getElementById("category");
const sortSelect = document.getElementById("sort");
const productList = document.getElementById("productList");

const categories = ["all", ...new Set(products.map(p => p.category))];
categories.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categorySelect.appendChild(option);
});

function displayProducts(list) {
    productList.innerHTML = "";
    if(list.length === 0){
        productList.innerHTML = "<p>No products found.</p>";
        return;
    }
    list.forEach(p => {
        const div = document.createElement("div");
        div.className = "product";
        div.style.backgroundColor = colors[p.category]; // color by category
        div.innerHTML = `
            <h3>${p.name}</h3>
            <p>Category: ${p.category}</p>
            <p>Price: $${p.price}</p>
            <p>Rating: ${p.rating}</p>
        `;
        productList.appendChild(div);
    });
}
function updateProducts() {
    let filtered = products;
    const selectedCategory = categorySelect.value;
    if (selectedCategory !== "all") {
        filtered = filtered.filter(p => p.category === selectedCategory);
    }
    const sortBy = sortSelect.value;
    if (sortBy === "priceLow") filtered.sort((a,b) => a.price - b.price);
    else if (sortBy === "priceHigh") filtered.sort((a,b) => b.price - a.price);
    else if (sortBy === "name") filtered.sort((a,b) => a.name.localeCompare(b.name));
    else if (sortBy === "rating") filtered.sort((a,b) => b.rating - a.rating);
    displayProducts(filtered);
}
categorySelect.addEventListener("change", updateProducts);
sortSelect.addEventListener("change", updateProducts);
displayProducts(products);
