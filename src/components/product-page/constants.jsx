// src/components/product-page/constants.js
import {
  Heart,
  ShoppingCart,
  Search,
  Filter,
  Star,
  Truck,
  Shield,
  RefreshCw,
  Leaf,
} from "lucide-react";
import React from "react"; // Import React for JSX in categoryIcons

export const categories = [
  "All",
  "Plant",
  "Vase",
  "Seed",
  "Flower",
  "Vegetables",
];

export const categoryIcons = {
  All: <Filter className="w-4 h-4 mr-1" />,
  Plant: <Leaf className="w-4 h-4 mr-1" />,
  Vase: <ShoppingCart className="w-4 h-4 mr-1" />, // Note: Using ShoppingCart here for 'Vase'
  Seed: <RefreshCw className="w-4 h-4 mr-1" />, // Note: Using RefreshCw here for 'Seed'
  Flower: <Heart className="w-4 h-4 mr-1" />, // Note: Using Heart here for 'Flower'
  Vegetables: <Truck className="w-4 h-4 mr-1" />, // Note: Using Truck here for 'Vegetables'
};

// You can also define global colors here if consistent
export const GREEN = "#10b981";
export const DARK_GREEN = "#059669";
