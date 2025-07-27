// import React from 'react'
// // import FlowerBlogCards from '../components/FlowerBlogCards'
// import BlogPage from '../components/blog-page/BlogPage'

// const BlogPage = () => {
//   return (
//     <div>
//       {/* <FlowerBlogCards /> */}
//       <BlogPage />
//     </div>
//   )
// }

// export default BlogPage


// BlogPage.jsx
import React from "react";
import BlogCard from "../components/blog-page/BlogCard";
import Sidebar from "../components/blog-page/Sidebar";
import Flower_1 from "../assets/Flower_1.avif";
import Flower_2 from "../assets/Flower_2.avif";
import Flower_3 from "../assets/Flower_3.avif";

const flowerBlogs = [
  {
    id: 1,
    title: "The Language of Flowers: What Your Bouquet Says",
    date: "7/23/2025",
    description:
      "Did you know every flower holds meaning? Explore the hidden language behind your favorite blossoms.",
    image: Flower_1,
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

export default function BlogPage() {
  return (
    <div className="flex flex-col md:flex-row gap-6 px-6 py-8">
      <div className="flex flex-col gap-6 flex-1">
        {flowerBlogs.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
      <Sidebar posts={flowerBlogs} />
    </div>
  );
}