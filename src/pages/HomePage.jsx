import React, { useState } from "react";

// Import components
import HeroSlider from "../components/home-page/HeroSlider";
import WhyChooseSection from "../components/home-page/WhyChooseSection";
// import PopularEssentialsSection from "../components/home-page/PopularEssentialsSection";
import { allProducts } from "../data/ProductsPage/product.js";
import { slidesData } from "../components/home-page/data";
import TopProductsSection from "../components/product-page/TopProductsSection";
import { Link } from "react-router-dom";

// ✅ Import Contact section
import ContactPage from "../pages/ContactPage.jsx"
import { MdContactPage } from "react-icons/md";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [wishlist, setWishlist] = useState([]);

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

        {/* 🌱 Top Products Section */}
        {/* <TopProductsSection
          allProducts={allProducts.slice(0, 6)}
          onWishlist={handleWishlist}
          wishlist={wishlist}
        /> */}
        <TopProductsSection
          allProducts={allProducts}
          onWishlist={handleWishlist}
          wishlist={wishlist}
        />
        

        {/* 👇 See More Products Button */}
        <div className="mt-4 flex justify-center">
          <Link to="/products">
            <button className="bg-[#009B67] hover:bg-[#009B67] text-white font-semibold px-6 py-2 rounded-full transition text-sm shadow-md cursor-pointer my-4">
              See More Products →
            </button>
          </Link>
        </div>

        {/* 📩 Contact Section */}
        <ContactPage />
      </div>
    </div>
  );
}
