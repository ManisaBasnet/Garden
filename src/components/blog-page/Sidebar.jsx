import React from "react";

export default function Sidebar({ posts }) {
  return (
    <div className="w-full md:w-1/3 bg-white shadow-md rounded-xl p-4">
      <h3 className="text-lg font-bold text-green-800 mb-4">Recent Posts</h3>
      <div className="space-y-6">
        {posts.map((post) => {
          const preview =
            post.intro?.length > 80
              ? post.intro.slice(0, 50) + "..."
              : post.intro;

          return (
            <div key={post.id} className="flex gap-3 items-start">
              <img
                src={post.image}
                alt={post.title}
                className="w-12 h-12 object-cover rounded"
              />
              <div>
                <a
                  href={`/blog/${post.id}`}
                  className="text-sm text-green-700 hover:underline font-medium"
                >
                  {post.title.length > 60
                    ? post.title.slice(0, 57) + "..."
                    : post.title}
                </a>
                <p className="text-xs text-gray-500">{post.date}</p>
                {preview && (
                  <p className="text-xs text-gray-600 mt-1">{preview}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
