// src/components/home-page/data.js
import React from 'react';
import { Star, Award, LeafyGreen, LifeBuoy, Sprout } from 'lucide-react';

// Import local assets (ensure these paths are correct relative to THIS file or where they are used)
// For demonstration, I'm assuming these are directly importable.
// If you're using Vite/CRA, these imports should work.
import small from '../../assets/picture/small.jpg';
import flowers from '../../assets/picture/flowers.jpg';
import green from '../../assets/picture/green.jpg';



export const slidesData = [
  {
    image: small,
    title: "Shaping the Future of Gardening",
    subtitle: "A garden is a friend you can visit anytime",
    buttonText: "About Us",
    link: "/about-us", // Added link for navigation
  },
  {
    image: flowers,
    title: "Grow With Nature",
    subtitle: "Green your space with our vibrant nursery collection",
    buttonText: "Explore Our Products",
    link: "/products", // Added link for navigation
  },
  {
    image: green,
    title: "Fresh Plants, Fresh Air",
    subtitle: "Make your home a greener place",
    buttonText: "Our Blogs",
    link: "/blogs", // Added link for navigation (create this route if needed)
  },
];

export const whyChooseFeatures = [
  {
    title: "Top Quality Plants",
    desc: "Healthy, well-cared-for plants from trusted growers to ensure your garden flourishes.",
    icon: <Award className="w-8 h-8" />, // Using Lucide icon
  },
  {
    title: "Expert Guidance",
    desc: "Our nursery experts are here to help with care tips, design ideas, and plant recommendations.",
    icon: <LeafyGreen className="w-8 h-8" />, // Using Lucide icon
  },
  {
    title: "Eco-Friendly Practice",
    desc: "We use sustainable methods and materials that are safe for the environment.",
    icon: <Sprout className="w-8 h-8" />, // Using Lucide icon
  },
  {
    title: "Customer Support",
    desc: "We’re here for you before and after your purchase. Your garden success is our goal.",
    icon: <LifeBuoy className="w-8 h-8" />, // Using Lucide icon
  },
];

export const popularEssentials = [
  {
    id: 1, // Add IDs for potential linking to product detail page
    title: "Classic Rose Bush",
    desc: "Fragrant and beautiful, a garden favorite",
    price: "Rs. 29.99",
    image: "https://images.unsplash.com/photo-1596700877544-672506e7683e?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Example image URL
    link: "/product/17" // Assuming Rose Plant is product ID 17 from your allProducts
  },
  {
    id: 2,
    title: "Organic Vegetable Seed Pack",
    desc: "Start your own healthy, organic garden",
    price: "Rs. 14.99",
    image: "https://images.unsplash.com/photo-1579201502446-0b1c09b4f9f4?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Example image URL
    link: "/product/12" // Assuming Sunflower Seeds is product ID 12
  },
  {
    id: 3,
    title: "Decorative Pots Set",
    desc: "Stylish and durable pots to complement your plants",
    price: "Rs. 39.99",
    image: "https://images.unsplash.com/photo-1565011720827-c6a620786523?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Example image URL
    link: "/product/7" // Assuming Garden Vase is product ID 7
  },
  {
    id: 4,
    title: "Premium Potting Soil",
    desc: "Nutrient-rich soil mix for all plant types",
    price: "Rs. 9.99",
    image: "https://images.unsplash.com/photo-1518331333790-25e24747a544?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Example image URL
    link: "/products" // Generic link if no specific product page
  },
  {
    id: 5,
    title: "Organic Fertilizer",
    desc: "Safe and effective nutrients for healthy growth",
    price: "Rs. 12.50",
    image: "https://images.unsplash.com/photo-1518331333790-25e24747a544?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Example image URL
    link: "/products"
  },
  {
    id: 6,
    title: "Gardening Tool Kit",
    desc: "Everything you need to dig, prune, and plant",
    price: "Rs. 24.99",
    image: "https://images.unsplash.com/photo-1518331333790-25e24747a544?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Example image URL
    link: "/products"
  },
];