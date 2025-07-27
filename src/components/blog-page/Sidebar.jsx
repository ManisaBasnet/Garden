// Sidebar.jsx
import React from "react";

export default function Sidebar({ posts }) {
  return (
    <div className="w-full md:w-1/3 bg-white shadow-md rounded-xl p-4">
      <h3 className="text-lg font-bold text-green-800 mb-4">Recent Posts</h3>
      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="flex gap-3 items-start">
            <img
              src={post.image}
              alt={post.title}
              className="w-12 h-12 object-cover rounded"
            />
            <a
              href={`/blog/${post.id}`}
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
  );
}