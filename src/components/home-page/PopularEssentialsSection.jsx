// src/components/home-page/PopularEssentialsSection.jsx
import React from 'react';
import ProductShowcaseCard from './ProductShowcaseCard';
import { popularEssentials } from './data'; // Import popular essentials from data file
import { Link } from 'react-router-dom'; // Import Link for navigation

const PopularEssentialsSection = () => {
  return (
    <section className="bg-green-50 py-16 px-6 md:px-24 text-center">
      <h2 className="text-4xl md:text-5xl font-bold text-green-800 mb-4">
        Popular Garden Essentials
      </h2>
      <p className="text-gray-600 text-lg max-w-3xl mx-auto mb-12">
        Everything you need to make your garden flourish
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {popularEssentials.map((product) => (
          <ProductShowcaseCard key={product.id} product={product} />
        ))}
      </div>

      {/* Button to More Products */}
      <div className="mt-12">
        <Link to="/products"> {/* Use Link for proper routing */}
          <button className="bg-[#45a837] hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-full transition text-lg">
            See More Products →
          </button>
        </Link>
      </div>
    </section>
  );
};

export default PopularEssentialsSection;