// src/pages/ProductPage.jsx
import React, { useState, useContext } from "react"; // Import useContext

// Import your CartContext
import { CartContext } from '../context/CartContext'; // Adjust path if necessary

// Import the new components
import ProductHeader from "../components/product-page/ProductHeader.jsx";
import CategoryFilter from "../components/product-page/CategoryFilter.jsx";
import ProductGrid from "../components/product-page/ProductGrid.jsx";
import TopProductsSection from "../components/product-page/TopProductsSection.jsx";
import RecentlyAddedSection from "../components/product-page/RecentlyAddedSection.jsx";
import NoProductsFound from "../components/product-page/NoProductsFound.jsx";

const ProductPage = () => {
  // Consume the CartContext
  // 'products' is now the global list of all products
  // 'wishlist' is the global wishlist state (array of IDs)
  // 'toggleWishlist' is the global function to add/remove from wishlist
  const { products, wishlist, toggleWishlist } = useContext(CartContext);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  // Filter products using the 'products' array from context
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.desc.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // The handleWishlist function is now removed,
  // as we'll directly pass 'toggleWishlist' from context to children.

  const handleClearFilters = () => {
    setSelectedCategory("All");
    setSearchTerm("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50 font-sans">
      <ProductHeader searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Top Products */}
        {/* <TopProductsSection
          allProducts={products} // Use products from context
          onWishlist={toggleWishlist} // Pass toggleWishlist from context
          wishlist={wishlist} // Pass wishlist from context
        /> */}

        {/* Categories */}
        <CategoryFilter
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          allProducts={products} // Pass products from context for category counts
          filteredProductsCount={filteredProducts.length}
        />

        {/* Dynamic Product Grid or Empty State */}
        {filteredProducts.length > 0 ? (
          <>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              {selectedCategory === "All"
                ? "All Products"
                : `${selectedCategory} Collection`}
            </h3>
            <p className="text-gray-600 mb-6">
              {selectedCategory === "All"
                ? "Browse our complete collection of plants, seeds, vases and more"
                : `Discover our premium ${selectedCategory.toLowerCase()} selection`}
            </p>
            <ProductGrid
              products={filteredProducts}
              onWishlist={toggleWishlist} // Pass toggleWishlist from context
              wishlist={wishlist} // Pass wishlist from context
            />
          </>
        ) : (
          <NoProductsFound onClearFilters={handleClearFilters} />
        )}

        <br/>
        <br/>

        <TopProductsSection
          allProducts={products} // Use products from context
          onWishlist={toggleWishlist} // Pass toggleWishlist from context
          wishlist={wishlist} // Pass wishlist from context
        />

        <br />

        {/* Recently Added Products */}
        <RecentlyAddedSection
          allProducts={products} // Use products from context
          onWishlist={toggleWishlist} // Pass toggleWishlist from context
          wishlist={wishlist} // Pass wishlist from context
        />
      </main>
    </div>
  );
};

export default ProductPage;