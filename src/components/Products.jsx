import React, { useState } from "react";
import allProducts from "../data/ProductsPage/product.js";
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

// const allProducts = [
//   // PLANTS
//   {
//     id: 1,
//     name: "Peace Lily",
//     price: 22,
//     oldPrice: 35,
//     category: "Plant",
//     image:
//       "https://i.pinimg.com/736x/2c/1f/c0/2c1fc011e77f054f56a2992815f8e332.jpg",
//     desc: "Low-light indoor plant with air purifying qualities.",
//     rating: 4.8,
//     reviews: 124,
//   },
//   {
//     id: 2,
//     name: "Snake Plant",
//     price: 18,
//     oldPrice: 25,
//     category: "Plant",
//     image:
//       "https://i.pinimg.com/1200x/42/08/9a/42089a0f8af51ae4d21460efcda9bed6.jpg",
//     desc: "Hardy plant, great for oxygen and modern decor.",
//     rating: 4.9,
//     reviews: 89,
//   },
//   {
//     id: 3,
//     name: "ZZ Plant",
//     price: 30,
//     oldPrice: 45,
//     category: "Plant",
//     image:
//       "https://i.pinimg.com/1200x/3f/63/aa/3f63aac160ebc3fc3800f432132eb50e.jpg",
//     desc: "Drought-tolerant glossy-leaf houseplant.",
//     rating: 4.7,
//     reviews: 156,
//   },
//   {
//     id: 4,
//     name: "Spider Plant",
//     price: 15,
//     oldPrice: 22,
//     category: "Plant",
//     image:
//       "https://i.pinimg.com/1200x/2c/2e/2b/2c2e2b57cefd7a2830a7defd780e7d95.jpg",
//     desc: "Easy to grow, improves indoor air quality.",
//     rating: 4.6,
//     reviews: 78,
//   },
//   {
//     id: 5,
//     name: "Areca Palm",
//     price: 35,
//     oldPrice: 50,
//     category: "Plant",
//     image:
//       "https://i.pinimg.com/1200x/68/43/0c/68430c772c68ca98b8d2851d5421fb93.jpg",
//     desc: "Lush tropical palm for corner decor.",
//     rating: 4.8,
//     reviews: 92,
//   },
//   {
//     id: 6,
//     name: "Cactus",
//     price: 10,
//     oldPrice: 15,
//     category: "Plant",
//     image:
//       "https://i.pinimg.com/736x/b8/01/81/b8018103c0865ce078dbba5b8e91e1ae.jpg",
//     desc: "Cute mini cactus in clay pot.",
//     rating: 4.5,
//     reviews: 45,
//   },

//   // VASE
//   {
//     id: 7,
//     name: "Garden Vase",
//     price: 18,
//     oldPrice: 30,
//     category: "Vase",
//     image:
//       "https://i.pinimg.com/1200x/be/d2/73/bed273cff7d22c8539c1cac1e974bba3.jpg",
//     desc: "Elegant ceramic vase for indoor plants.",
//     rating: 4.4,
//     reviews: 67,
//   },
//   {
//     id: 8,
//     name: "Glass Pot",
//     price: 20,
//     oldPrice: 35,
//     category: "Vase",
//     image:
//       "https://i.pinimg.com/1200x/23/40/3e/23403ead7bad0e95b6f25b1be493e529.jpg",
//     desc: "Transparent vase perfect for hydroponics.",
//     rating: 4.6,
//     reviews: 34,
//   },
//   {
//     id: 9,
//     name: "Clay Planter",
//     price: 12,
//     oldPrice: 20,
//     category: "Vase",
//     image:
//       "https://i.pinimg.com/1200x/98/d7/45/98d74531222f13f53847875f07760171.jpg",
//     desc: "Handcrafted terracotta clay pot.",
//     rating: 4.3,
//     reviews: 56,
//   },
//   {
//     id: 10,
//     name: "Marble Vase",
//     price: 25,
//     oldPrice: 40,
//     category: "Vase",
//     image:
//       "https://i.pinimg.com/736x/7b/25/72/7b25720169b26ada2c0c8857d4e255e1.jpg",
//     desc: "Premium finish with marble texture.",
//     rating: 4.7,
//     reviews: 23,
//   },
//   {
//     id: 11,
//     name: "Wall Hanging Vase",
//     price: 15,
//     oldPrice: 25,
//     category: "Vase",
//     image:
//       "https://i.pinimg.com/736x/58/f6/d9/58f6d93bdce4307f82046154ca094573.jpg",
//     desc: "Space-saving hanging vase design.",
//     rating: 4.2,
//     reviews: 41,
//   },

//   // SEEDS
//   {
//     id: 12,
//     name: "Sunflower Seeds",
//     price: 5,
//     oldPrice: 10,
//     category: "Seed",
//     image:
//       "https://i.pinimg.com/1200x/1b/ac/d1/1bacd1e910f6bb162960519932262310.jpg",
//     desc: "Grow bright sunflowers easily.",
//     rating: 4.5,
//     reviews: 189,
//   },
//   {
//     id: 13,
//     name: "Mint Seeds",
//     price: 4,
//     oldPrice: 9,
//     category: "Seed",
//     image:
//       "https://i.pinimg.com/736x/7c/9a/cd/7c9acda34aa81c5e068b0a7931fde5a5.jpg",
//     desc: "Fresh mint leaves for kitchen garden.",
//     rating: 4.6,
//     reviews: 145,
//   },
//   {
//     id: 14,
//     name: "Coriander Seeds",
//     price: 3,
//     oldPrice: 7,
//     category: "Seed",
//     image:
//       "https://i.pinimg.com/1200x/14/4e/1d/144e1d102c2a7f0db1cb900a18894dcd.jpg",
//     desc: "Grow aromatic coriander at home.",
//     rating: 4.4,
//     reviews: 167,
//   },
//   {
//     id: 15,
//     name: "Basil Seeds",
//     price: 6,
//     oldPrice: 10,
//     category: "Seed",
//     image:
//       "https://i.pinimg.com/736x/b3/90/0d/b3900d6a26cc5f53aa687818a0c67b5c.jpg",
//     desc: "Ideal for herbal and medicinal gardens.",
//     rating: 4.7,
//     reviews: 203,
//   },
//   {
//     id: 16,
//     name: "Lettuce Seeds",
//     price: 5,
//     oldPrice: 9,
//     category: "Seed",
//     image:
//       "https://i.pinimg.com/1200x/be/c9/68/bec96873cdd34562f8ea933867818abc.jpg",
//     desc: "Perfect for balcony veggie garden.",
//     rating: 4.3,
//     reviews: 98,
//   },

//   // FLOWERS
//   {
//     id: 17,
//     name: "Rose Plant",
//     price: 20,
//     oldPrice: 30,
//     category: "Flower",
//     image:
//       "https://i.pinimg.com/1200x/6c/6d/2e/6c6d2ef39773103052ad66819740b0e3.jpg",
//     desc: "Classic red rose flowering plant.",
//     rating: 4.8,
//     reviews: 234,
//   },
//   {
//     id: 18,
//     name: "Marigold Plant",
//     price: 12,
//     oldPrice: 18,
//     category: "Flower",
//     image:
//       "https://i.pinimg.com/1200x/f0/08/6d/f0086dc0dc0d317ae1fff8e304a94d7e.jpg",
//     desc: "Bright and festive yellow marigold.",
//     rating: 4.5,
//     reviews: 87,
//   },
//   {
//     id: 19,
//     name: "Petunia Pot",
//     price: 14,
//     oldPrice: 22,
//     category: "Flower",
//     image:
//       "https://i.pinimg.com/736x/ae/40/55/ae405554b5e78643163d39c58494ca27.jpg",
//     desc: "Colorful annual flowering beauty.",
//     rating: 4.6,
//     reviews: 76,
//   },
//   {
//     id: 20,
//     name: "Daisy Pot",
//     price: 10,
//     oldPrice: 16,
//     category: "Flower",
//     image:
//       "https://i.pinimg.com/736x/f4/55/98/f45598179e08c5ac43f20bbcafb87992.jpg",
//     desc: "Simple and pretty white daisy blooms.",
//     rating: 4.4,
//     reviews: 123,
//   },

//   // VEGETABLES
//   {
//     id: 21,
//     name: "Tomato Plant",
//     price: 12,
//     oldPrice: 20,
//     category: "Vegetables",
//     image:
//       "https://i.pinimg.com/736x/14/e2/b4/14e2b4891bc1dae189eb0529c39421cd.jpg",
//     desc: "Fresh tomato plant for terrace garden.",
//     rating: 4.7,
//     reviews: 156,
//   },
//   {
//     id: 22,
//     name: "Chili Plant",
//     price: 8,
//     oldPrice: 14,
//     category: "Vegetables",
//     image:
//       "https://i.pinimg.com/736x/b1/35/d4/b135d4cdae136b94cd7f317c89fcdcc4.jpg",
//     desc: "Hot green chili plant for spicy lovers.",
//     rating: 4.5,
//     reviews: 89,
//   },
//   {
//     id: 23,
//     name: "Spinach Bundle",
//     price: 6,
//     oldPrice: 10,
//     category: "Vegetables",
//     image:
//       "https://i.pinimg.com/736x/a8/a2/b0/a8a2b059f337957982bb287c051dc01f.jpg",
//     desc: "Grow leafy greens on your window sill.",
//     rating: 4.3,
//     reviews: 67,
//   },
//   {
//     id: 24,
//     name: "Carrot Pot",
//     price: 10,
//     oldPrice: 16,
//     category: "Vegetables",
//     image:
//       "https://i.pinimg.com/736x/53/16/4e/53164e2996ce9e5fd6498fb74000862c.jpg",
//     desc: "Grow crunchy carrots organically.",
//     rating: 4.6,
//     reviews: 98,
//   },
// ];

const categoryIcons = {
  All: <Filter className="w-4 h-4 mr-1" />,
  Plant: <Leaf className="w-4 h-4 mr-1" />,
  Vase: <ShoppingCart className="w-4 h-4 mr-1" />,
  Seed: <RefreshCw className="w-4 h-4 mr-1" />,
  Flower: <Heart className="w-4 h-4 mr-1" />,
  Vegetables: <Truck className="w-4 h-4 mr-1" />,
};

const ProductCard = ({ product, onCart, onWishlist, wishlist, isInCart }) => {
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null;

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
      <div className="relative overflow-hidden rounded-t-3xl">
        <img
          src={product.image}
          alt={product.name}
          className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-6">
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
        <button
          onClick={() => onCart(product.id)}
          disabled={isInCart}
          className={`w-full py-3 px-4 rounded-2xl font-semibold text-sm transition-all duration-300 ${
            isInCart
              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105"
          }`}
        >
          {isInCart ? "Already in Cart" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};
  
const ProductPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState([]);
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

  const topProductIds = showMoreTop ? [1, 2, 17, 15, 5, 3, 10, 12] : [1, 2, 17, 15];

  const recentProductIds = showMoreRecent
    ? [24, 23, 22, 20, 19, 18, 16, 17
      
    ]
    : [24, 23, 22, 20];

  const handleCart = (id) => {
    if (!cart.includes(id)) setCart([...cart, id]);
  };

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

          {/* Icons */}
          {/* <div className="flex items-center space-x-4"> */}
            {/* <div className="relative group">
              <button className="p-3 rounded-2xl bg-gray-100 hover:bg-emerald-100 transition-colors duration-300">
                <Heart className="w-6 h-6 text-gray-600 group-hover:text-emerald-600" />
              </button>
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </div>

            <div className="relative group">
              <button className="p-3 rounded-2xl bg-gray-100 hover:bg-emerald-100 transition-colors duration-300">
                <ShoppingCart className="w-6 h-6 text-gray-600 group-hover:text-emerald-600" />
              </button>
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-emerald-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </div>
          </div> */}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Top Products */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900"> Top Products</h2>
            <button
              onClick={() => setShowMoreTop(!showMoreTop)}
              className="text-emerald-600 hover:text-emerald-700 font-medium text-sm hover:underline transition-colors"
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
                  onCart={handleCart}
                  onWishlist={handleWishlist}
                  wishlist={wishlist}
                  isInCart={cart.includes(product.id)}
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
                  onCart={handleCart}
                  onWishlist={handleWishlist}
                  wishlist={wishlist}
                  isInCart={cart.includes(product.id)}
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
              className="text-emerald-600 hover:text-emerald-700 font-medium text-sm hover:underline transition-colors"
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
                  onCart={handleCart}
                  onWishlist={handleWishlist}
                  wishlist={wishlist}
                  isInCart={cart.includes(product.id)}
                />
              ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductPage;



