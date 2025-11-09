const products = [
    { name: "Laptop", category: "Electronics", price: 25000, instock: true, rating: 4.7 },
    { name: "Smartphone", category: "Electronics", price: 15000, instock: false, rating: 4.2 },
    { name: "Smart Watch", category: "Electronics", price: 900, instock: true, rating: 4.5 },
    { name: "Headphones", category: "Electronics", price: 800, instock: true, rating: 3.9 },
    { name: "T-shirt", category: "Clothing", price: 350, instock: true, rating: 4.1 },
    { name: "Sneakers", category: "Clothing", price: 900, instock: false, rating: 4.6 },
    { name: "Jacket", category: "Clothing", price: 1200, instock: true, rating: 4.8 },
    { name: "Backpack", category: "Accessories", price: 500, instock: true, rating: 4.3 },
    { name: "Sunglasses", category: "Accessories", price: 700, instock: false, rating: 3.7 },
];

function applyFilter(filterName, filteredProducts) {
    console.log(`\n${filterName}:`);
    filteredProducts.forEach(product => {
        console.log(`✅ ${product.name} - ${product.price} EGP - ⭐ ${product.rating}`);
    });
}

// 1. المنتجات المتوفرة فقط (inStock = true)
const inStockProducts = products.filter(product => product.instock === true);
applyFilter("المنتجات المتوفرة", inStockProducts);

// 2. المنتجات التي سعرها أقل من 1000 جنيه
const affordableProducts = products.filter(product => product.price < 1000);
applyFilter("المنتجات الأرخص من 1000", affordableProducts);

// 3. المنتجات ذات التقييم العالي (rating >= 4.5)
const highlyRatedProducts = products.filter(product => product.rating >= 4.5);
applyFilter("المنتجات ذات التقييم العالي", highlyRatedProducts);

// 4. منتجات من نوع معين وسعرها أقل من 5000 ومتوفرة
const specificCategoryAndAffordableAndInStock = products.filter(product =>
    product.category === "Electronics" && product.price < 5000 && product.instock === true
);
applyFilter("منتجات إلكترونيات متوفرة وأقل من 5000", specificCategoryAndAffordableAndInStock);