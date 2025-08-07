import React from "react";
import { useParams, Link } from "react-router-dom";
import blogPosts from "../data/Blog/blog.js";

const BlogDetailPage = () => {
  const { id } = useParams();
  const blogId = parseInt(id, 10);
  const blog = blogPosts.find((post) => post.id === blogId);

  if (!blog) {
    return (
      <div className="p-6 text-red-500 text-center text-lg">Blog not found.</div>
    );
  }

  const sortedBlogs = [...blogPosts].sort((a, b) => a.id - b.id);
  const currentIndex = sortedBlogs.findIndex((post) => post.id === blogId);
  const totalBlogs = sortedBlogs.length;

  const prevIndex = (currentIndex - 1 + totalBlogs) % totalBlogs;
  const nextIndex = (currentIndex + 1) % totalBlogs;
  const prevBlog = sortedBlogs[prevIndex];
  const nextBlog = sortedBlogs[nextIndex];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-green-50 py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-6">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full max-h-[300px] object-cover rounded-lg mb-6"
        />
        <h1 className="text-4xl font-bold text-green-700 mb-2">{blog.title}</h1>
        <p className="text-sm text-gray-400 mb-6">{blog.date}</p>

        {/* Intro Section */}
        {blog.intro && (
          <p className="text-gray-800 leading-relaxed text-lg italic border-l-4 border-green-500 pl-4 mb-6">
            {blog.intro}
          </p>
        )}

        {/* Symbolism / Flowers List Section */}
        {blog.symbolism && (
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-green-700 mb-3">Flower Symbolism</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-800">
              {blog.symbolism.map(({ flower, meaning }) => (
                <li key={flower}>
                  <strong>{flower}:</strong> {meaning}
                </li>
              ))}
            </ul>
          </section>
        )}

        {blog.flowers && (
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-green-700 mb-3">Flowers to Grow</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-800">
              {blog.flowers.map(({ name, description }) => (
                <li key={name}>
                  <strong>{name}:</strong> {description}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Tips Section */}
        {blog.tips && (
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-green-700 mb-3">Tips</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-800">
              {blog.tips.map((tip, idx) => (
                <li key={idx}>{tip}</li>
              ))}
            </ul>
          </section>
        )}

        {blog.careTips && (
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-green-700 mb-3">Care Tips</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-800">
              {blog.careTips.map((tip, idx) => (
                <li key={idx}>{tip}</li>
              ))}
            </ul>
          </section>
        )}

        {/* Benefits Section */}
        {blog.benefits && (
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-green-700 mb-3">Healing Benefits</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-800">
              {blog.benefits.map(({ flower, effect }) => (
                <li key={flower}>
                  <strong>{flower}:</strong> {effect}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* How to Use Section */}
        {blog.howToUse && (
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-green-700 mb-3">How to Use Aromatherapy</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-800">
              {blog.howToUse.map((method, idx) => (
                <li key={idx}>{method}</li>
              ))}
            </ul>
          </section>
        )}

        {/* Trivia / Scientific Note */}
        {(blog.trivia || blog.scientificNote) && (
          <section className="mb-8 bg-green-50 border border-green-300 rounded p-4 text-gray-700 italic">
            {blog.trivia && <p className="mb-2">{blog.trivia}</p>}
            {blog.scientificNote && <p>{blog.scientificNote}</p>}
          </section>
        )}

        {/* Navigation Section with Thumbnails */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            to={`/blog/${prevBlog.id}`}
            className="flex items-center gap-4 bg-green-50 p-4 rounded-md hover:bg-green-100 transition"
          >
            <img
              src={prevBlog.image}
              alt={prevBlog.title}
              className="w-16 h-16 object-cover rounded-md"
            />
            <div>
              <p className="text-xs text-gray-500">Previous</p>
              <h4 className="text-sm font-medium text-green-700">{prevBlog.title}</h4>
            </div>
          </Link>

          <Link
            to={`/blog/${nextBlog.id}`}
            className="flex items-center gap-4 bg-green-50 p-4 rounded-md hover:bg-green-100 transition justify-end text-right"
          >
            <div>
              <p className="text-xs text-gray-500">Next</p>
              <h4 className="text-sm font-medium text-green-700">{nextBlog.title}</h4>
            </div>
            <img
              src={nextBlog.image}
              alt={nextBlog.title}
              className="w-16 h-16 object-cover rounded-md"
            />
          </Link>
        </div>

        {/* Back to Blogs Button */}
        <div className="mt-10 text-center">
          <Link
            to="/blogs"
            className="inline-block px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
          >
            Back to Blogs
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BlogDetailPage;
