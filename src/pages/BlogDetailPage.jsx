import React from "react";
import { useParams } from "react-router-dom";
import Flower_1 from "../assets/Flower_1.avif";
import Flower_2 from "../assets/Flower_2.avif";
import Flower_3 from "../assets/Flower_3.avif";

const blogPosts = [
  {
    id: 1,
    title: "The Language of Flowers: What Your Bouquet Says",
    date: "7/23/2025",
    content:
      "Did you know every flower holds meaning? Explore the hidden language behind your favorite blossoms. From roses symbolizing love to lilies representing purity, flowers have spoken volumes throughout history.",
    image: Flower_1,
  },
  {
    id: 2,
    title: "5 Easy Flowers to Grow in Your Balcony Garden",
    date: "7/20/2025",
    content:
      "Make your balcony bloom! Petunias, marigolds, and pansies are easy to grow and bring instant color. Learn the light and watering needs for each, and get started today!",
    image: Flower_2,
  },
  {
    id: 3,
    title: "The Healing Power of Flowers in Aromatherapy",
    date: "7/18/2025",
    content:
      "Flowers like lavender, chamomile, and jasmine aren’t just beautiful—they offer healing through scent. Discover how aromatherapy can naturally relieve stress and anxiety.",
    image: Flower_3,
  },
];

const BlogDetailPage = () => {
  const { id } = useParams();
  const blog = blogPosts.find((post) => post.id === parseInt(id));

  if (!blog) {
    return (
      <div className="p-6 text-red-500 text-center text-lg">Blog not found.</div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <img src={blog.image} alt={blog.title} className="w-full rounded-xl mb-6" />
      <h1 className="text-3xl font-bold text-green-800 mb-2">{blog.title}</h1>
      <p className="text-sm text-gray-400 mb-4">{blog.date}</p>
      <p className="text-gray-700 leading-relaxed">{blog.content}</p>
    </div>
  );
};

export default BlogDetailPage;
