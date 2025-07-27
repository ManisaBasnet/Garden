import React from "react";

import Flower_1 from "../assets/Flower_1.avif";

import Flower_2 from "../assets/Flower_2.avif";

import Flower_3 from "../assets/Flower_3.avif";
import { Link } from "react-router-dom";
const flowerBlogs = [
  {
    id: 1,
    title: "The Language of Flowers: What Your Bouquet Says",
    date: "7/23/2025",
    description:
      "Did you know every flower holds meaning? Explore the hidden language behind your favorite blossoms.",
    image: Flower_1, // Replace with your real image path
  },
  {
    id: 2,
    title: "5 Easy Flowers to Grow in Your Balcony Garden",
    date: "7/20/2025",
    description:
      "Make your balcony bloom! These flowers are perfect for beginners and add instant color to your space.",
    image: Flower_2,
  },
  {
    id: 3,
    title: "The Healing Power of Flowers in Aromatherapy",
    date: "7/18/2025",
    description:
      "Flowers don’t just look good—they also help relieve stress, anxiety, and boost your mood naturally.",
    image: Flower_3,
  },
];

export default function FlowerBlogCards() {
  return (
    <div className="flex flex-col md:flex-row gap-6 px-25 py-8">
      {/* Blog Cards Section */}
      <div className=" flex flex-col gap-6 flex-1">
        {flowerBlogs.map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-xl shadow-md flex flex-col md:flex-row overflow-hidden"
          >
            <img
              src={post.image}
              alt={post.title}
              className="h-48 md:h-auto md:w-1/3 object-cover"
            />
            <div className="p-4 flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-semibold text-green-800">
                  {post.title}
                </h2>
                <p className="text-sm text-gray-400 mt-1">{post.date}</p>
                <p className="text-gray-600 mt-2 text-sm">{post.description}</p>
              </div>
              <Link to="/blog_details">
              <button className="mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md w-fit text-sm font-semibold">
                Read More
              </button>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Sidebar Section */}
      <div className="w-full md:w-1/3 bg-white shadow-md rounded-xl p-4">
        <h3 className="text-lg font-bold text-green-800 mb-4">Recent Posts</h3>
        <div className="space-y-4">
          {flowerBlogs.map((post) => (
            <div key={post.id} className="flex gap-3 items-start">
              <img
                src={post.image}
                alt={post.title}
                className="w-12 h-12 object-cover rounded"
              />
              <a
                href="#"
                className="text-sm text-green-700 hover:underline font-medium"
              >
                {post.title.length > 60
                  ? post.title.slice(0, 57) + "..."
                  : post.title}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
