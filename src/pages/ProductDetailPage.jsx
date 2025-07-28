// // ProductDetailPage.jsx
// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom'; // Import useParams and useNavigate
// import allProducts from '../data/ProductsPage/product.js'; // Ensure this path is correct

// // Assuming you have these icons from lucide-react if needed, or remove them
// import { Heart, ShoppingCart, Star } from "lucide-react";


// const ProductDetailPage = () => {
//   const { id } = useParams(); // Get the product ID from the URL
//   const navigate = useNavigate(); // For navigating programmatically

//   const [product, setProduct] = useState(null);
//   const [selectedImage, setSelectedImage] = useState('');
//   const [quantity, setQuantity] = useState(1);

//   useEffect(() => {
//     // Find the product by ID from your allProducts data
//     const foundProduct = allProducts.find(p => p.id === parseInt(id)); // Convert id to integer

//     if (foundProduct) {
//       setProduct(foundProduct);
//       setSelectedImage(foundProduct.image); // Set initial main image
//     } else {
//       // If product not found, redirect to a 404 page or product listing
//       navigate('/products'); // Or '/404' if you have one
//     }
//   }, [id, navigate]); // Re-run effect if ID changes

//   if (!product) {
//     // You could also show a loading spinner here
//     return <div className="flex items-center justify-center min-h-screen">Product not found or loading...</div>;
//   }

//   // --- Functions to handle product page interactions (Add to Cart/Wishlist) ---
//   // These would typically interact with global state or a context API
//   const handleAddToCart = () => {
//     console.log(`Added ${quantity} of ${product.name} (ID: ${product.id}) to cart.`);
//     // Here you would dispatch an action to add to global cart state
//   };

//   const handleToggleWishlist = () => {
//     console.log(`Toggled wishlist for ${product.name} (ID: ${product.id}).`);
//     // Here you would dispatch an action to toggle global wishlist state
//   };

//   const changeImage = (newSrc) => {
//     setSelectedImage(newSrc);
//   };

//   const getRatingStars = (rating) => {
//     const stars = [];
//     for (let i = 0; i < 5; i++) {
//       if (i < Math.floor(rating)) {
//         stars.push(<Star key={i} className="size-6 text-yellow-500 fill-yellow-500" />);
//       } else if (i < rating) {
//         // For half stars or partial fill, you might need a different icon or a gradient
//         stars.push(<Star key={i} className="size-6 text-yellow-500 fill-current" />); // Example: current color for partial
//       } else {
//         stars.push(<Star key={i} className="size-6 text-gray-300" />);
//       }
//     }
//     return stars;
//   };

//   return (
//     <div className="bg-gray-100 min-h-screen flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8">
//       <div className="container mx-auto bg-white rounded-lg shadow-xl overflow-hidden p-6 md:p-8">
//         <div className="flex flex-col md:flex-row -mx-4">
//           {/* Product Images */}
//           <div className="w-full md:w-1/2 px-4 mb-8 md:mb-0">
//             <img
//               src={selectedImage}
//               alt={product.name}
//               className="w-full h-auto rounded-lg shadow-md mb-4 object-cover max-h-[500px]"
//             />
//             <div className="flex gap-2 py-2 justify-center overflow-x-auto">
//               {/* You might want to include more images in your product data */}
//               {product.images && product.images.length > 0 ? (
//                 product.images.map((imgSrc, index) => (
//                   <img
//                     key={index}
//                     src={imgSrc}
//                     alt={`${product.name} thumbnail ${index + 1}`}
//                     className={`size-16 sm:size-20 object-cover rounded-md cursor-pointer transition duration-300 ${
//                       selectedImage === imgSrc ? 'border-2 border-emerald-500 opacity-100' : 'opacity-60 hover:opacity-100'
//                     }`}
//                     onClick={() => changeImage(imgSrc)}
//                   />
//                 ))
//               ) : (
//                 // Fallback for single image, or if product.images is empty
//                 <img
//                   src={product.image} // Use the main product image as a thumbnail
//                   alt={`${product.name} thumbnail`}
//                   className={`size-16 sm:size-20 object-cover rounded-md cursor-pointer transition duration-300 border-2 border-emerald-500 opacity-100`}
//                 />
//               )}
//             </div>
//           </div>

//           {/* Product Details */}
//           <div className="w-full md:w-1/2 px-4">
//             <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">{product.name}</h2>
//             <p className="text-gray-600 mb-4 text-sm">Category: <span className="font-semibold">{product.category}</span></p>

//             <div className="mb-4 flex items-baseline gap-3">
//               <span className="text-3xl font-bold text-emerald-600">Rs{product.price.toFixed(2)}</span>
//               {product.oldPrice && (
//                 <span className="text-xl text-gray-500 line-through">Rs{product.oldPrice.toFixed(2)}</span>
//               )}
//             </div>

//             <div className="flex items-center mb-4">
//               <div className="flex">{getRatingStars(product.rating)}</div>
//               <span className="ml-2 text-gray-600 text-sm">
//                 {product.rating} ({product.reviews} reviews)
//               </span>
//             </div>

//             <p className="text-gray-700 mb-6 leading-relaxed">
//               {product.desc}
//             </p>

//             {/* Quantity Selector */}
//             <div className="mb-6">
//               <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">Quantity:</label>
//               <input
//                 type="number"
//                 id="quantity"
//                 name="quantity"
//                 min={1}
//                 value={quantity}
//                 onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
//                 className="w-20 text-center rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring focus:ring-emerald-200 focus:ring-opacity-50 py-2"
//               />
//             </div>

//             {/* Action Buttons */}
//             <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 mb-6">
//               <button
//                 onClick={handleAddToCart}
//                 className="bg-emerald-600 flex items-center justify-center gap-2 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-colors duration-300 text-lg font-semibold"
//               >
//                 <ShoppingCart className="size-6" />
//                 Add to Cart 
//               </button>
//               <button   
//                 onClick={handleToggleWishlist}
//                 className="bg-gray-200 flex items-center justify-center gap-2 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors duration-300 text-lg font-semibold"
//               >
//                 <Heart className="size-6" />
//                 Add to Wishlist
//               </button>
//             </div>

//             {/* Additional Info / Key Features (if available in product data) */}
//             {product.features && product.features.length > 0 && (
//               <div>
//                 <h3 className="text-lg font-semibold mb-2 text-gray-800">Key Features:</h3>
//                 <ul className="list-disc list-inside text-gray-700 space-y-1">
//                   {product.features.map((feature, index) => (
//                     <li key={index}>{feature}</li>
//                   ))}
//                 </ul>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductDetailPage;


// ProductDetailPage.jsx
import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

// Import your CartContext
import { CartContext } from '../context/CartContext'; // Adjust path if necessary

// Lucide React icons
import { Heart, ShoppingCart, Star } from "lucide-react";


const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Consume the CartContext, now with the updated addToCart signature
  const { products, addToCart, toggleWishlist, isProductInWishlist, getProductById } = useContext(CartContext);

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Determine if the current product is in the wishlist
  const isInWishlist = product ? isProductInWishlist(product.id) : false;

  useEffect(() => {
    // Use getProductById from context to find the product
    const foundProduct = getProductById(parseInt(id)); // Convert id to integer

    if (foundProduct) {
      setProduct(foundProduct);
      // Set initial main image: prefer the first image in 'images' array,
      // otherwise fall back to 'image' property.
      setSelectedImage(foundProduct.images && foundProduct.images.length > 0 ? foundProduct.images[0] : foundProduct.image);
    } else {
      // If product not found, redirect to product listing or a 404 page
      navigate('/products'); // Or '/404' if you have one
    }
  }, [id, navigate, getProductById]); // dependencies: id, navigate, and getProductById (from context)

  // Handle case where product is not yet loaded or not found
  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 text-gray-700 text-lg">
        Loading product details...
      </div>
    );
  }

  // --- Functions to handle product page interactions ---
  const handleAddToCart = () => {
    // Call the addToCart function from context, passing the product and the desired quantity
    addToCart(product, quantity);
  };

  const handleToggleWishlist = () => {
    // Call the toggleWishlist function from context
    toggleWishlist(product.id);
  };

  const changeImage = (newSrc) => {
    setSelectedImage(newSrc);
  };

  const getRatingStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      if (i < Math.floor(rating)) {
        stars.push(<Star key={i} className="size-6 text-yellow-500 fill-yellow-500" />);
      } else if (i < rating && rating % 1 !== 0) { // Check for a non-whole number rating for half-star visual
        // For half stars, a half-filled icon or a gradient could be used
        // Lucide doesn't have a direct half-star, so we'll use a semi-filled look or a different approach
        // A common workaround is to use the full star with reduced opacity or a custom SVG
        stars.push(<Star key={i} className="size-6 text-yellow-500 fill-yellow-500 opacity-50" />);
      }
      else {
        stars.push(<Star key={i} className="size-6 text-gray-300" />);
      }
    }
    return stars;
  };

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto bg-white rounded-lg shadow-xl overflow-hidden p-6 md:p-8">
        <div className="flex flex-col md:flex-row -mx-4">
          {/* Product Images */}
          <div className="w-full md:w-1/2 px-4 mb-8 md:mb-0">
            <img
              src={selectedImage}
              alt={product.name}
              className="w-full h-auto rounded-lg shadow-md mb-4 object-cover max-h-[500px]"
            />
            <div className="flex gap-2 py-2 justify-center overflow-x-auto">
              {/* Ensure product.images is an array before mapping */}
              {product.images && product.images.length > 0 ? (
                product.images.map((imgSrc, index) => (
                  <img
                    key={index}
                    src={imgSrc}
                    alt={`${product.name} thumbnail ${index + 1}`}
                    className={`size-16 sm:size-20 object-cover rounded-md cursor-pointer transition duration-300 ${
                      selectedImage === imgSrc ? 'border-2 border-emerald-500 opacity-100' : 'opacity-60 hover:opacity-100'
                    }`}
                    onClick={() => changeImage(imgSrc)}
                  />
                ))
              ) : (
                // Fallback for single image, or if product.images is empty/undefined
                <img
                  src={product.image} // Use the main product image as a thumbnail
                  alt={`${product.name} thumbnail`}
                  className={`size-16 sm:size-20 object-cover rounded-md cursor-pointer transition duration-300 border-2 border-emerald-500 opacity-100`}
                />
              )}
            </div>
          </div>

          {/* Product Details */}
          <div className="w-full md:w-1/2 px-4">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">{product.name}</h2>
            <p className="text-gray-600 mb-4 text-sm">Category: <span className="font-semibold">{product.category}</span></p>

            <div className="mb-4 flex items-baseline gap-3">
              <span className="text-3xl font-bold text-emerald-600">Rs{product.price.toFixed(2)}</span>
              {product.oldPrice && (
                <span className="text-xl text-gray-500 line-through">Rs{product.oldPrice.toFixed(2)}</span>
              )}
            </div>

            <div className="flex items-center mb-4">
              <div className="flex">{getRatingStars(product.rating)}</div>
              <span className="ml-2 text-gray-600 text-sm">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            <p className="text-gray-700 mb-6 leading-relaxed">
              {product.desc}
            </p>

            {/* Quantity Selector */}
            <div className="mb-6">
              <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">Quantity:</label>
              <input
                type="number"
                id="quantity"
                name="quantity"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-20 text-center rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring focus:ring-emerald-200 focus:ring-opacity-50 py-2"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 mb-6">
              <button
                onClick={handleAddToCart}
                className="bg-emerald-600 flex items-center justify-center gap-2 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-colors duration-300 text-lg font-semibold cursor-pointer"
              >
                <ShoppingCart className="size-6" />
                Add to Cart
              </button>
              <button
                onClick={handleToggleWishlist}
                className={`flex items-center justify-center gap-2 px-6 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors duration-300 text-lg font-semibold cursor-pointer
                  ${isInWishlist
                    ? 'bg-red-500 text-white hover:bg-red-600 focus:ring-red-500' // If in wishlist, show as red
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-500' // If not, show as gray
                  }`
                }
              >
                <Heart className={`size-6 ${isInWishlist ? 'fill-white' : ''}`} /> {/* Fill heart if in wishlist */}
                {isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
              </button>
            </div>

            {/* Additional Info / Key Features (if available in product data) */}
            {product.features && product.features.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Key Features:</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  {product.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;