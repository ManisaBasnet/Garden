// BlogCard.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function BlogCard({ post }) {
  return (
    <div className="bg-white rounded-xl shadow-md flex flex-col md:flex-row overflow-hidden">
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
        <Link to={`/blog/${post.id}`}>
          <button className="mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md w-fit text-sm font-semibold">
            Read More
          </button>
        </Link>
      </div>
    </div>
  );
}
