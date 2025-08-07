import React from "react";
import { Link } from "react-router-dom";

export default function BlogCard({ post }) {
  // Helper function to truncate text and add ellipsis
  const truncateText = (text, maxLength) => {
    if (!text) return "";
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
  };

  return (
    <div className="bg-white flex-col  md:flex-row   rounded-2xl shadow-md flex items-start gap-4 p-4 hover:shadow-lg transition duration-200">
      <img
        src={post.image}
        alt={post.title}
        className="w-50 h-38 mx-auto object-cover rounded-lg flex-shrink-0"
        loading="lazy"
      />

      <div className="flex flex-col justify-between flex-1">
        <div>
          <h2 className="text-xl font-semibold text-green-800">{post.title}</h2>
          <p className="text-sm text-gray-400 mt-1">{post.date}</p>
          <p className="text-gray-700 text-sm mt-2 text-justify">
            {truncateText(post.intro, 150) || "No introduction available."}
          </p>
        </div>

        <div className="mt-3">
          <Link
            to={`/blog/${post.id}`}
            className="inline-block bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-4 py-2 rounded-md transition duration-200"
          >
            Read More
          </Link>
        </div>
      </div>
    </div>
  );
}
