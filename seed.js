const mongoose = require("mongoose");
const Product = require("./models/Product");

mongoose.connect("mongodb://127.0.0.1:27017/ai-shop");

const products = [
  // Footwear
  { name: "Nike Air Max", category: "Footwear", price: 3000, image: "https://cdn.pixabay.com/photo/2020/08/27/14/29/sneaker-5522169_1280.jpg" },
  { name: "Adidas Runner", category: "Footwear", price: 2500, image: "https://picsum.photos/200?2" },
  { name: "Puma Sneakers", category: "Footwear", price: 2200, image: "https://picsum.photos/200?3" },

  // Clothing
  { name: "Casual T-Shirt", category: "Clothing", price: 800, image: "https://picsum.photos/200?4" },
  { name: "Denim Jeans", category: "Clothing", price: 1500, image: "https://picsum.photos/200?5" },
  { name: "Hoodie", category: "Clothing", price: 1200, image: "https://picsum.photos/200?6" },

  // Electronics
  { name: "Smart Watch", category: "Electronics", price: 5000, image: "https://picsum.photos/200?7" },
  { name: "Wireless Earbuds", category: "Electronics", price: 2000, image: "https://picsum.photos/200?8" },
  { name: "Bluetooth Speaker", category: "Electronics", price: 3000, image: "https://picsum.photos/200?9" },
];

// Add more automatically
const generateMore = () => {
  let more = [];
  for (let i = 10; i <= 40; i++) {
    more.push({
      name: "Product " + i,
      category: i % 2 === 0 ? "Clothing" : "Footwear",
      price: 500 + i * 50,
      image: `https://picsum.photos/200?${i}`
    });
  }
  return more;
};

const allProducts = [...products, ...generateMore()];

async function seedData() {
  await Product.deleteMany(); // clear old data
  await Product.insertMany(allProducts);
  console.log("Products added!");
  mongoose.disconnect();
}

seedData();