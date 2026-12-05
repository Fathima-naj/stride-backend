
import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Product from "../models/productModel.js";

const products = [
  {
    name: "The Everyday Runner",
    slug: "the-everyday-runner",
    description: "A versatile everyday sneaker designed for effortless comfort and timeless style.",
    price: 3499,
    compareAtPrice: 3999,
    category: "Sneakers",
    gender: "Men",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=85",
    ],
    sizes: ["7", "8", "9", "10", "11"],
    colors: ["Red", "Black"],
    stock: 25,
    isFeatured: true,
  },
  {
    name: "Classic Street Low",
    slug: "classic-street-low",
    description: "A clean low-top silhouette for everyday outfits.",
    price: 2999,
    category: "Casual",
    gender: "Women",
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=900&q=85",
    ],
    sizes: ["5", "6", "7", "8", "9"],
    colors: ["White", "Beige"],
    stock: 18,
    isFeatured: true,
  },
  {
    name: "Urban Essential",
    slug: "urban-essential",
    description: "A modern sneaker with a versatile silhouette.",
    price: 3999,
    category: "Sneakers",
    gender: "Unisex",
    images: [
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=900&q=85",
    ],
    sizes: ["6", "7", "8", "9", "10", "11"],
    colors: ["White", "Grey"],
    stock: 30,
    isFeatured: true,
  },
  {
    name: "Modern Court",
    slug: "modern-court",
    description: "Minimal court-inspired footwear for a refined everyday look.",
    price: 2799,
    category: "Casual",
    gender: "Women",
    images: [
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=900&q=85",
    ],
    sizes: ["5", "6", "7", "8"],
    colors: ["Cream", "Brown"],
    stock: 14,
    isFeatured: true,
  },
];

const seedProducts = async () => {
  try {
    await connectDB();

    for (const product of products) {
      await Product.findOneAndUpdate(
        { slug: product.slug },
        product,
        { upsert: true, new: true, runValidators: true }
      );
    }

    console.log("STRIDE sample products added successfully.");
  } catch (error) {
    console.error("Product seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedProducts();
