// // ProductPage.jsx
// import React, { useState } from "react";
// import allProducts from "../data/ProductsPage/product.js"; // Your product data
// import { Link } from 'react-router-dom'; // Import Link

// import {
//   Heart,
//   ShoppingCart,
//   Search,
//   Filter,
//   Star,
//   Truck,
//   Shield,
//   RefreshCw,
//   Leaf,
// } from "lucide-react";

// const GREEN = "#10b981";
// const DARK_GREEN = "#059669";

// const categories = ["All", "Plant", "Vase", "Seed", "Flower", "Vegetables"];

// const categoryIcons = {
//   All: <Filter className="w-4 h-4 mr-1" />,
//   Plant: <Leaf className="w-4 h-4 mr-1" />,
//   Vase: <ShoppingCart className="w-4 h-4 mr-1" />,
//   Seed: <RefreshCw className="w-4 h-4 mr-1" />,
//   Flower: <Heart className="w-4 h-4 mr-1" />,
//   Vegetables: <Truck className="w-4 h-4 mr-1" />,
// };

// const ProductCard = ({ product, onCart, onWishlist, wishlist, isInCart }) => {
//   const discount = product.oldPrice
//     ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
//     : null;

//   return (
//     <div className="group relative bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-emerald-200 transform hover:-translate-y-2">
//       {discount && (
//         <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
//           -{discount}%
//         </div>
//       )}
//       <button
//         onClick={() => onWishlist(product.id)}
//         className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-lg hover:bg-white transition-all duration-300 group/heart"
//       >
//         <Heart
//           className={`w-5 h-5 transition-all duration-300 ${
//             wishlist.includes(product.id)
//               ? "fill-red-500 text-red-500 scale-110"
//               : "text-gray-400 group-hover/heart:text-red-500 group-hover/heart:scale-110"
//           }`}
//         />
//       </button>

//       {/* Wrap the clickable product image and name with Link */}
//       <Link to={`/product/${product.id}`} className="block">
//         <div className="relative overflow-hidden rounded-t-3xl">
//           <img
//             src={product.image}
//             alt={product.name}
//             className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-110"
//           />
//           <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//         </div>
//         <div className="p-6 pb-2"> {/* Adjusted padding to keep buttons outside */}
//           <div className="flex items-center gap-2 mb-2">
//             <div className="flex items-center gap-1">
//               <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 animate-pulse" />
//               <span className="text-sm font-medium text-gray-700">
//                 {product.rating}
//               </span>
//             </div>
//             <span className="text-sm text-gray-400">
//               ({product.reviews} reviews)
//             </span>
//           </div>
//           <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-emerald-600 transition-colors">
//             {product.name}
//           </h3>
//           <p className="text-sm text-gray-600 mb-4 line-clamp-2 leading-relaxed">
//             {product.desc}
//           </p>
//           <div className="flex items-center gap-3 mb-4">
//             <span className="text-2xl font-bold text-emerald-600">
//               ₹{product.price}
//             </span>
//             {product.oldPrice && (
//               <span className="text-lg text-gray-400 line-through">
//                 ₹{product.oldPrice}
//               </span>
//             )}
//           </div>
//         </div>
//       </Link> {/* End of Link for product details */}

//       {/* Add to Cart button is outside the Link because it has its own action */}
//       <div className="px-6 pb-6"> {/* New div for button to control its padding */}
//         <button
//           onClick={() => onCart(product.id)}
//           disabled={isInCart}
//           className={`w-full py-3 px-4 rounded-2xl font-semibold text-sm transition-all duration-300 ${
//             isInCart
//               ? "bg-gray-100 text-gray-400 cursor-not-allowed"
//               : "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105"
//           }`}
//         >
//           {isInCart ? "Already in Cart" : "Add to Cart"}
//         </button>
//       </div>
//     </div>
//   );
// };

// // ... (rest of your ProductPage component remains the same)
// const ProductPage = () => {
//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [cart, setCart] = useState([]);
//   const [wishlist, setWishlist] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [showMoreTop, setShowMoreTop] = useState(false);
//   const [showMoreRecent, setShowMoreRecent] = useState(false);

//   const filteredProducts = allProducts.filter((product) => {
//     const matchesCategory =
//       selectedCategory === "All" || product.category === selectedCategory;
//     const matchesSearch =
//       product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       product.desc.toLowerCase().includes(searchTerm.toLowerCase());
//     return matchesCategory && matchesSearch;
//   });

//   const topProductIds = showMoreTop ? [1, 2, 17, 15, 5, 3, 10, 12] : [1, 2, 17, 15];

//   const recentProductIds = showMoreRecent
//     ? [24, 23, 22, 20, 19, 18, 16, 17]
//     : [24, 23, 22, 20];

//   const handleCart = (id) => {
//     if (!cart.includes(id)) setCart([...cart, id]);
//   };

//   const handleWishlist = (id) => {
//     if (wishlist.includes(id)) {
//       setWishlist(wishlist.filter((item) => item !== id));
//     } else {
//       setWishlist([...wishlist, id]);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50">
//       <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-gray-200 shadow-sm">
//         <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
//           {/* Search */}
//           <div className="flex-1 max-w-md mx-8">
//             <div className="relative">
//               <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//               <input
//                 type="text"
//                 placeholder="Search plants, seeds, vases..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all duration-300 bg-gray-50 focus:bg-white"
//               />
//             </div>
//           </div>
//           {/* Icons (wishlist/cart) are commented out in original, keep as is */}
//         </div>
//       </header>

//       <main className="max-w-7xl mx-auto px-6 py-12">
//         {/* Top Products */}
//         <div className="mb-16">
//           <div className="flex items-center justify-between mb-8">
//             <h2 className="text-3xl font-bold text-gray-900"> Top Products</h2>
//             <button
//               onClick={() => setShowMoreTop(!showMoreTop)}
//               className="text-emerald-600 hover:text-emerald-700 font-medium text-sm hover:underline transition-colors"
//             >
//               {showMoreTop ? "View Less ←" : "View All →"}
//             </button>
//           </div>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
//             {allProducts
//               .filter((p) => topProductIds.includes(p.id))
//               .map((product) => (
//                 <ProductCard
//                   key={product.id}
//                   product={product}
//                   onCart={handleCart}
//                   onWishlist={handleWishlist}
//                   wishlist={wishlist}
//                   isInCart={cart.includes(product.id)}
//                 />
//               ))}
//           </div>
//         </div>

//         {/* Categories */}
//         <div className="mb-16">
//           <div className="flex items-center justify-between mb-8">
//             <h2 className="text-3xl font-bold text-gray-900">
//               Shop by Category
//             </h2>
//             <div className="flex items-center space-x-2 text-sm text-gray-500">
//               <Filter className="w-4 h-4" />
//               <span>{filteredProducts.length} products</span>
//             </div>
//           </div>
//           <div className="flex flex-wrap gap-3">
//             {categories.map((category) => (
//               <button
//                 key={category}
//                 onClick={() => setSelectedCategory(category)}
//                 className={`px-6 py-3 rounded-2xl font-medium transition-all duration-300 ${
//                   selectedCategory === category
//                     ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-200"
//                     : "bg-white text-gray-600 hover:bg-emerald-50 hover:text-emerald-600 border border-gray-200 hover:border-emerald-200"
//                 }`}
//               >
//                 {category}
//                 {category !== "All" && (
//                   <span className="ml-2 text-xs opacity-70">
//                     ({allProducts.filter((p) => p.category === category).length}
//                     )
//                   </span>
//                 )}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Dynamic Product Grid */}
//         {filteredProducts.length > 0 && (
//           <>
//             <h3 className="text-2xl font-bold text-gray-900 mb-2">
//               {selectedCategory === "All"
//                 ? "All Products"
//                 : `${selectedCategory} Collection`}
//             </h3>
//             <p className="text-gray-600 mb-6">
//               {selectedCategory === "All"
//                 ? "Browse our complete collection of plants, seeds, vases and more"
//                 : `Discover our premium ${selectedCategory.toLowerCase()} selection`}
//             </p>
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
//               {filteredProducts.map((product) => (
//                 <ProductCard
//                   key={product.id}
//                   product={product}
//                   onCart={handleCart}
//                   onWishlist={handleWishlist}
//                   wishlist={wishlist}
//                   isInCart={cart.includes(product.id)}
//                 />
//               ))}
//             </div>
//           </>
//         )}

//         {/* Empty State */}
//         {filteredProducts.length === 0 && (
//           <div className="text-center py-16">
//             <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-3xl flex items-center justify-center">
//               <Search className="w-12 h-12 text-gray-400" />
//             </div>
//             <h3 className="text-xl font-semibold text-gray-900 mb-2">
//               No products found
//             </h3>
//             <p className="text-gray-500 mb-6">
//               Try adjusting your search or filter criteria
//             </p>
//             <button
//               onClick={() => {
//                 setSelectedCategory("All");
//                 setSearchTerm("");
//               }}
//               className="bg-emerald-500 text-white px-6 py-3 rounded-2xl font-medium hover:bg-emerald-600 transition-colors"
//             >
//               Clear filters
//             </button>
//           </div>
//         )}
//         <br />

//         {/* Recently Added Products (Moved Here) */}
//         <div className="mb-16">
//           <div className="flex items-center justify-between mb-8">
//             <h2 className="text-3xl font-bold text-gray-900">
//               {" "}
//               Recently Added
//             </h2>
//             <button
//               onClick={() => setShowMoreRecent(!showMoreRecent)}
//               className="text-emerald-600 hover:text-emerald-700 font-medium text-sm hover:underline transition-colors"
//             >
//               {showMoreRecent ? "View Less ←" : "View All →"}
//             </button>
//           </div>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
//             {allProducts
//               .filter((p) => recentProductIds.includes(p.id))
//               .map((product) => (
//                 <ProductCard
//                   key={product.id}
//                   product={product}
//                   onCart={handleCart}
//                   onWishlist={handleWishlist}
//                   wishlist={wishlist}
//                   isInCart={cart.includes(product.id)}
//                 />
//               ))}
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default ProductPage;


// ProductPage.jsx
import React, { useState } from "react";
import allProducts from "../data/ProductsPage/product.js"; // Your product data
import { Link, useNavigate } from 'react-router-dom'; // Import Link and useNavigate

import {
  Heart,
  ShoppingCart,
  Search,
  Filter,
  Star,
  Truck,
  Shield,
  RefreshCw,
  Leaf,
} from "lucide-react";

const GREEN = "#10b981";
const DARK_GREEN = "#059669";

const categories = ["All", "Plant", "Vase", "Seed", "Flower", "Vegetables"];

const categoryIcons = {
  All: <Filter className="w-4 h-4 mr-1" />,
  Plant: <Leaf className="w-4 h-4 mr-1" />,
  Vase: <ShoppingCart className="w-4 h-4 mr-1" />,
  Seed: <RefreshCw className="w-4 h-4 mr-1" />,
  Flower: <Heart className="w-4 h-4 mr-1" />,
  Vegetables: <Truck className="w-4 h-4 mr-1" />,
};

const ProductCard = ({ product, onWishlist, wishlist }) => {
  // We no longer need onCart or isInCart props here
  const navigate = useNavigate(); // Initialize useNavigate hook

  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null;

  // Handler for the "Add to Cart" button
  const handleAddToCartClick = (e) => {
    e.preventDefault(); // Prevent the default link behavior if inside a link
    e.stopPropagation(); // Stop event propagation to prevent triggering parent Link
    navigate(`/product/${product.id}`); // Navigate to the product detail page
  };

  return (
    <div className="group relative bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-emerald-200 transform hover:-translate-y-2">
      {discount && (
        <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
          -{discount}%
        </div>
      )}
      <button
        onClick={() => onWishlist(product.id)}
        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-lg hover:bg-white transition-all duration-300 group/heart"
      >
        <Heart
          className={`w-5 h-5 transition-all duration-300 ${
            wishlist.includes(product.id)
              ? "fill-red-500 text-red-500 scale-110"
              : "text-gray-400 group-hover/heart:text-red-500 group-hover/heart:scale-110"
          }`}
        />
      </button>

      {/* Link wraps the entire product card except the add to cart button if you want the whole card clickable to details */}
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative overflow-hidden rounded-t-3xl">
          <img
            src={product.image}
            alt={product.name}
            className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        <div className="p-6 pb-2">
          {" "}
          {/* Adjusted padding to keep buttons outside */}
          <div className="flex items-center gap-2 mb-2">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 animate-pulse" />
              <span className="text-sm font-medium text-gray-700">
                {product.rating}
              </span>
            </div>
            <span className="text-sm text-gray-400">
              ({product.reviews} reviews)
            </span>
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-emerald-600 transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-gray-600 mb-4 line-clamp-2 leading-relaxed">
            {product.desc}
          </p>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl font-bold text-emerald-600">
              ₹{product.price}
            </span>
            {product.oldPrice && (
              <span className="text-lg text-gray-400 line-through">
                ₹{product.oldPrice}
              </span>
            )}
          </div>
        </div>
      </Link>{" "}
      {/* End of Link for product details */}
      {/* Add to Cart button is outside the Link because it has its own action */}
      <div className="px-6 pb-6">
        {" "}
        {/* New div for button to control its padding */}
        <button
          onClick={handleAddToCartClick} // Use the new handler here
          className={`w-full py-3 px-4 rounded-2xl font-semibold text-sm transition-all duration-300
            bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105 cursor-pointer
          `}
        >
          View Details to Add to Cart
        </button>
      </div>
    </div>
  );
};


const ProductPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState([]); // Keep cart state, as it will be used for isInCart logic on product details
  const [wishlist, setWishlist] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showMoreTop, setShowMoreTop] = useState(false);
  const [showMoreRecent, setShowMoreRecent] = useState(false);

  const filteredProducts = allProducts.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.desc.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });


//dynamic rendeing for top products
  const topProductIds = showMoreTop ? [1, 2, 17, 15, 5, 3, 10, 12] : [1, 2, 4 , 17, 15];



  const recentProductIds = showMoreRecent
    ? [1, 24, 5,  23, 22, 20, 19, 18, 16, 17]
    : [1, 24, 5, 23, 22,6, 9, 20];

  // The handleCart function is no longer needed in ProductPage for direct add
  // However, you might still use it in the Cart context/state management for when the user *does* add from the detail page.
  // For simplicity here, we'll remove it as it's not directly triggered from ProductCard anymore.
  // const handleCart = (id) => {
  //   if (!cart.includes(id)) setCart([...cart, id]);
  // };

  const handleWishlist = (id) => {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter((item) => item !== id));
    } else {
      setWishlist([...wishlist, id]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50">
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Search */}
          <div className="flex-1 max-w-md mx-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search plants, seeds, vases..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all duration-300 bg-gray-50 focus:bg-white"
              />
            </div>
          </div>
          {/* Icons (wishlist/cart) are commented out in original, keep as is */}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Top Products */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900"> Top Products</h2>
            <button
              onClick={() => setShowMoreTop(!showMoreTop)}
              className="text-emerald-600 hover:text-emerald-700 font-medium text-sm hover:underline transition-colors cursor-pointer"
            >
              {showMoreTop ? "View Less ←" : "View All →"}
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {allProducts
              .filter((p) => topProductIds.includes(p.id))
              .map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onWishlist={handleWishlist}
                  wishlist={wishlist}
                  // isInCart and onCart props are removed from here
                />
              ))}
          </div>
        </div>

        {/* Categories */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              Shop by Category
            </h2>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Filter className="w-4 h-4" />
              <span>{filteredProducts.length} products</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-2xl font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-200"
                    : "bg-white text-gray-600 hover:bg-emerald-50 hover:text-emerald-600 border border-gray-200 hover:border-emerald-200"
                }`}
              >
                {category}
                {category !== "All" && (
                  <span className="ml-2 text-xs opacity-70">
                    ({allProducts.filter((p) => p.category === category).length}
                    )
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Product Grid */}
        {filteredProducts.length > 0 && (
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onWishlist={handleWishlist}
                  wishlist={wishlist}
                  // isInCart and onCart props are removed from here
                />
              ))}
            </div>
          </>
        )}

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-3xl flex items-center justify-center">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No products found
            </h3>
            <p className="text-gray-500 mb-6">
              Try adjusting your search or filter criteria
            </p>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSearchTerm("");
              }}
              className="bg-emerald-500 text-white px-6 py-3 rounded-2xl font-medium hover:bg-emerald-600 transition-colors"
            >
              Clear filters
            </button>
          </div>
        )}
        <br />

        {/* Recently Added Products (Moved Here) */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              {" "}
              Recently Added
            </h2>   
            <button
              onClick={() => setShowMoreRecent(!showMoreRecent)}
              className="text-emerald-600 hover:text-emerald-700 font-medium text-sm hover:underline transition-colors cursor-pointer"
            >
              {showMoreRecent ? "View Less ←" : "View All →"}
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {allProducts
              .filter((p) => recentProductIds.includes(p.id))
              .map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onWishlist={handleWishlist}
                  wishlist={wishlist}
                  // isInCart and onCart props are removed from here
                />
              ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductPage;