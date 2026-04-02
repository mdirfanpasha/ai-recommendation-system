const express = require("express");
const mongoose = require("mongoose");
const Product = require("./models/Product");
const Activity = require("./models/UserActivity");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/ai-shop")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/chat", async (req, res) => {
  const { message } = req.body;

  try {
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a helpful shopping assistant. Suggest products smartly."
        },
        {
          role: "user",
          content: message
        }
      ]
    });

    res.json({
      reply: response.choices[0].message.content
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Routes test
app.get("/", (req, res) => {
  res.send("Server is running");
});

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});

app.post("/add-product", async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



// ADD PRODUCT
app.post("/add-product", async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL PRODUCTS
app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// TRACK USER CLICK
app.post("/track", async (req, res) => {
  const { userId, productId } = req.body;

  await Activity.create({ userId, productId });

  res.json({ message: "Tracked successfully" });
});

// RECOMMEND PRODUCTS
app.get("/recommend/:userId", async (req, res) => {
  const userId = req.params.userId;

  // Step 1: Get user activity
  const activities = await Activity.find({ userId });

  const productIds = activities.map(a => a.productId);

  // Step 2: Get those products
  const products = await Product.find({
    _id: { $in: productIds }
  });

  // Step 3: Extract categories
  const categories = products.map(p => p.category);

  // Step 4: Recommend similar category products
  const recommended = await Product.find({
    category: { $in: categories }
  });

  res.json(recommended);
});