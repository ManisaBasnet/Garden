import React, { useState } from "react";

// Home page components
import HeroSlider from "../components/home-page/HeroSlider";
import WhyChooseSection from "../components/home-page/WhyChooseSection";
import { slidesData } from "../components/home-page/data";

// Product components
import { allProducts } from "../data/ProductsPage/product.js";
import TopProductsSection from "../components/product-page/TopProductsSection";
import CategoryFilter from "../components/product-page/CategoryFilter";

// About & Contact components (from AboutContactPage)
import Intro from "../components/AboutUs/Intro";
import Mission from "../components/AboutUs/Mission";
import ItemSection from "../components/AboutUs/ItemSection";
import Service from "../components/AboutUs/Service";
import Team from "../components/AboutUs/Team";
import Stats from "../components/AboutUs/Stats";
import Contact from "../components/Contact/Contact";
import Form from "../components/Contact/Form";

import { Link } from "react-router-dom";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [wishlist, setWishlist] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts =
    selectedCategory === "All"
      ? allProducts
      : allProducts.filter((product) => product.category === selectedCategory);

  const handleWishlist = (id) => {
    setWishlist((prevWishlist) =>
      prevWishlist.includes(id)
        ? prevWishlist.filter((item) => item !== id)
        : [...prevWishlist, id]
    );
  };

  return (
    <div className="font-sans relative">
      {isLoading && (
        <div className="h-screen w-full flex justify-center items-center bg-black text-white text-2xl">
          Loading...
        </div>
      )}

      <div className={`${isLoading ? "hidden" : "block"}`}>
        {/* 🌿 Sliding Image Section */}
        <HeroSlider
          slides={slidesData}
          isLoading={isLoading}
          setIsLoading={setIsLoading}
        />

        {/* ✅ Why Choose GreenHaven Section */}
        <WhyChooseSection />

        {/* 📘 About Us & Services Section */}
        {/* <Intro />
        <Mission />
        <ItemSection />
        <Service />
        <Team />
        <Stats /> */}

        {/* 🧠 Category Filter Section */}
        <div className="px-6 md:px-16 mt-4">
          <CategoryFilter
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            allProducts={allProducts}
            filteredProductsCount={filteredProducts.length}
          />
        </div>

        {/* 🌱 Top Products Section */}
        <div className="px-6 md:px-16">
          <TopProductsSection
            allProducts={filteredProducts}
            onWishlist={handleWishlist}
            wishlist={wishlist}
          />
        </div>

        {/* 👇 See More Products Button */}
        <div className="mt-4 flex justify-center">
          <Link to="/products">
            <button className="bg-[#45a837] hover:bg-[#3b8c2e] text-white font-semibold px-6 py-2 rounded-full transition text-sm shadow-md cursor-pointer my-4">
              See More Products →
            </button>
          </Link>
        </div>

        {/* 📩 Contact Section */}
        <Contact />
        <Form />
      </div>
    </div>
  );
}
