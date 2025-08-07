// BlogPage.jsx
import React from "react";
import BlogCard from "../components/blog-page/BlogCard";
import Sidebar from "../components/blog-page/Sidebar";
import blogPosts from "../data/Blog/blog";

export default function BlogPage() {
  return (
    <div className="flex flex-col md:flex-row gap-6 px-4 md:px-15 py-8">
      <div className="flex flex-col gap-6 flex-1">
        {blogPosts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
      <Sidebar posts={blogPosts} />
    </div>
  );
}
