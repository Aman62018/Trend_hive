import mongoose from "mongoose";
import dotenv from "dotenv";
import productModel from "./models/productModel.js";

dotenv.config();

const imageUrl =
  "https://caslay.in/cdn/shop/files/4M6A6955_aa3135f0-e5bb-4ab9-8961-b0f66c41f144.jpg?v=1761468045&width=1445";
const footwearImage =
  "https://www.campusshoes.com/cdn/shop/files/OG-33_OG-33_WHT-MBLU_01.webp?v=1763550423";
const pantsImage =
  "https://rukminim2.flixcart.com/image/316/420/xif0q/jean/2/2/a/34-p-premium-01-mens-jeans-ice-blue-plus91-original-imahm9wzxbycbf8g.jpeg?q=90&crop=false";
const shirtImage =
  "https://uspoloassn.in/cdn/shop/files/1_fb05a78f-34e0-4bc4-b527-79b897cbf839_500x.jpg?v=1771954798";

const dummyProducts = [
  {
    name: "T-Shirt",
    description: "Comfortable cotton t-shirt",
    price: 499,
    image: [imageUrl],
    category: "Clothing",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    bestseller: true,
    date: Date.now(),
  },
  {
    name: "Shirt",
    description: "Formal white shirt",
    price: 799,
    image: [shirtImage],
    category: "Clothing",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
    date: Date.now(),
  },
  {
    name: "Hoodie",
    description: "Casual hoodie",
    price: 1299,
    image: [shirtImage],
    category: "Clothing",
    subCategory: "Winterwear",
    sizes: ["M", "L"],
    bestseller: true,
    date: Date.now(),
  },
  {
    name: "Jacket",
    description: "Winter warm jacket",
    price: 2499,
    image: [imageUrl],
    category: "Clothing",
    subCategory: "Winterwear",
    sizes: ["M", "L", "XL"],
    bestseller: true,
    date: Date.now(),
  },
  {
    name: "Sweater",
    description: "Warm wool sweater",
    price: 1199,
    image: [imageUrl],
    category: "Clothing",
    subCategory: "Winterwear",
    sizes: ["M", "L"],
    bestseller: false,
    date: Date.now(),
  },
  {
    name: "Jeans",
    description: "Stylish blue jeans",
    price: 999,
    image: [pantsImage],
    category: "Clothing",
    subCategory: "Bottomwear",
    sizes: ["M", "L", "XL"],
    bestseller: true,
    date: Date.now(),
  },
  {
    name: "Formal Pants",
    description: "Office wear pants",
    price: 1199,
    image: [pantsImage],
    category: "Clothing",
    subCategory: "Formal",
    sizes: ["M", "L", "XL"],
    bestseller: true,
    date: Date.now(),
  },
  {
    name: "Track Pants",
    description: "Sports track pants",
    price: 899,
    image: [pantsImage],
    category: "Clothing",
    subCategory: "Sportswear",
    sizes: ["M", "L", "XL"],
    bestseller: false,
    date: Date.now(),
  },
  {
    name: "Shorts",
    description: "Casual summer shorts",
    price: 599,
    image: [imageUrl],
    category: "Clothing",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L"],
    bestseller: false,
    date: Date.now(),
  },
  {
    name: "Gym Vest",
    description: "Sleeveless gym vest",
    price: 499,
    image: [imageUrl],
    category: "Clothing",
    subCategory: "Sportswear",
    sizes: ["M", "L"],
    bestseller: true,
    date: Date.now(),
  },

  // 👟 Footwear
  {
    name: "Sneakers",
    description: "Running shoes",
    price: 1999,
    image: [footwearImage],
    category: "Footwear",
    subCategory: "Sports",
    sizes: ["7", "8", "9"],
    bestseller: true,
    date: Date.now(),
  },
  {
    name: "Sandals",
    description: "Comfortable sandals",
    price: 699,
    image: [footwearImage],
    category: "Footwear",
    subCategory: "Casual",
    sizes: ["6", "7", "8"],
    bestseller: false,
    date: Date.now(),
  },
  {
    name: "Formal Shoes",
    description: "Office wear shoes",
    price: 1799,
    image: [footwearImage],
    category: "Footwear",
    subCategory: "Formal",
    sizes: ["7", "8", "9", "10"],
    bestseller: true,
    date: Date.now(),
  },
  {
    name: "Slippers",
    description: "Daily wear slippers",
    price: 399,
    image: [footwearImage],
    category: "Footwear",
    subCategory: "Casual",
    sizes: ["6", "7", "8"],
    bestseller: false,
    date: Date.now(),
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);

    // Optional: clear old data
    await productModel.deleteMany();

    // Insert new data
    await productModel.insertMany(dummyProducts);

    console.log("✅ Dummy data inserted");
    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

seedDB();
