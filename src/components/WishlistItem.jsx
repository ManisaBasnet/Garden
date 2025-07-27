// // import React from 'react';
// // import { XCircle } from 'lucide-react';

// // export default function WishlistItem({ item, onRemove }) {
// //   const { id, name, price, imageUrl } = item; // Destructure item properties

// //   return (
// //     <div className="relative bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden group">
// //       {/* Remove Button */}
// //       <button
// //         onClick={() => onRemove(id)}
// //         className="absolute top-3 right-3 p-1 bg-white rounded-full shadow-md text-gray-500 hover:text-red-600 hover:bg-red-50 transition-all duration-300 z-10"
// //         aria-label={`Remove ${name} from wishlist`}
// //       >
// //         <XCircle className="w-6 h-6" />
// //       </button>

// //       {/* Item Image */}
// //       <div className="w-full h-48 sm:h-56 md:h-64 overflow-hidden">
// //         <img
// //           src={imageUrl || 'https://via.placeholder.com/400x300?text=No+Image'} // Placeholder if no image
// //           alt={name}
// //           className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
// //         />
// //       </div>

// //       {/* Item Details */}
// //       <div className="p-4 flex flex-col items-start">
// //         <h3 className="text-lg font-semibold text-gray-800 mb-1 leading-tight">
// //           {name}
// //         </h3>
// //         <p className="text-xl font-bold text-green-700 mt-2">
// //           Rs. {price.toFixed(2)} {/* Format price to 2 decimal places */}
// //         </p>
// //         {/* You can add more details here if needed, e.g., product short description, category */}
// //         {/* <p className="text-sm text-gray-500 mt-2 line-clamp-2">{item.description}</p> */}
// //       </div>
// //     </div>
// //   );
// // }



// import React from 'react';
// import { XCircle, ShoppingCart, ArrowRight } from 'lucide-react';
// import { Link } from 'react-router-dom'; // Import Link for navigation

// export default function WishlistItem({ item, onRemove }) {
//   const { id, name, price, imageUrl } = item; // Destructure item properties

//   return (
//     <div className="relative bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden group">
//       {/* Remove Button */}
//       <button
//         onClick={() => onRemove(id)}
//         className="absolute top-3 right-3 p-1 bg-white rounded-full shadow-md text-gray-500 hover:text-red-600 hover:bg-red-50 transition-all duration-300 z-10"
//         aria-label={`Remove ${name} from wishlist`}
//       >
//         <XCircle className="w-6 h-6" />
//       </button>

//       {/* Item Image - clickable to product detail */}
//       <Link to={`/product/${id}`} className="block">
//         <div className="w-full h-48 sm:h-56 md:h-64 overflow-hidden">
//           <img
//             src={imageUrl || 'https://placehold.co/400x300/E0E0E0/6C757D?text=No+Image'} // Placeholder if no image
//             alt={name}
//             className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
//           />
//         </div>
//       </Link>

//       {/* Item Details */}
//       <div className="p-4 flex flex-col items-start">
//         <Link to={`/product/${id}`} className="block w-full"> {/* Link for name too */}
//           <h3 className="text-lg font-semibold text-gray-800 mb-1 leading-tight hover:text-green-600 transition-colors">
//             {name}
//           </h3>
//         </Link>
//         <p className="text-xl font-bold text-green-700 mt-2">
//           Rs. {price.toFixed(2)} {/* Format price to 2 decimal places */}
//         </p>
        
//         {/* Add to Cart Button - navigates to product detail page */}
//         <Link
//           to={`/product/${id}`} // Navigate to the product detail page
//           className="mt-4 w-full inline-flex items-center justify-center px-4 py-2 bg-green-600 text-white font-semibold rounded-md shadow-md hover:bg-green-700 transition-colors duration-300 text-sm"
//         >
//           <ShoppingCart className="w-4 h-4 mr-2" /> View Details & Add to Cart
//         </Link>
//       </div>
//     </div>
//   );
// }

import React, { useContext } from 'react'; // Import useContext
import { XCircle, ShoppingCart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

// Import your CartContext
import { CartContext } from '../context/CartContext'; // Adjust path if necessary

export default function WishlistItem({ item, onRemove }) {
  // Consume the CartContext to get the addToCart function
  const { addToCart } = useContext(CartContext);

  // Destructure item properties. Assuming 'image' is the prop for the main image.
  // If your product data uses 'imageUrl', revert 'image' to 'imageUrl' here.
  const { id, name, price, image } = item; 

  const handleAddToCart = () => {
    addToCart(item, 1); // Add 1 quantity of this item to the cart
  };

  return (
    <div className="relative bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden group">
      {/* Remove Button */}
      <button
        onClick={() => onRemove(id)} // onRemove is passed from parent (Wishlist component)
        className="absolute top-3 right-3 p-1 bg-white rounded-full shadow-md text-gray-500 hover:text-red-600 hover:bg-red-50 transition-all duration-300 z-10"
        aria-label={`Remove ${name} from wishlist`}
      >
        <XCircle className="w-6 h-6" />
      </button>

      {/* Item Image - clickable to product detail */}
      <Link to={`/product/${id}`} className="block">
        <div className="w-full h-48 sm:h-56 md:h-64 overflow-hidden">
          <img
            src={image || 'https://placehold.co/400x300/E0E0E0/6C757D?text=No+Image'} // Use 'image' property
            alt={name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </Link>

      {/* Item Details */}
      <div className="p-4 flex flex-col items-start">
        <Link to={`/product/${id}`} className="block w-full"> {/* Link for name too */}
          <h3 className="text-lg font-semibold text-gray-800 mb-1 leading-tight hover:text-green-600 transition-colors">
            {name}
          </h3>
        </Link>
        <p className="text-xl font-bold text-green-700 mt-2">
          Rs. {price.toFixed(2)} {/* Format price to 2 decimal places */}
        </p>

        {/* New Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          className="mt-4 w-full inline-flex items-center justify-center px-4 py-2 bg-emerald-600 text-white font-semibold rounded-md shadow-md hover:bg-emerald-700 transition-colors duration-300 text-sm"
          aria-label={`Add ${name} to cart`}
        >
          <ShoppingCart className="w-4 h-4 mr-2" /> Add to Cart
        </button>

        {/* View Details Link (kept as a separate option) */}
        <Link
          to={`/product/${id}`}
          className="mt-2 w-full inline-flex items-center justify-center px-4 py-2 border border-gray-300 text-gray-700 font-semibold rounded-md shadow-sm hover:bg-gray-100 transition-colors duration-300 text-sm"
          aria-label={`View details for ${name}`}
        >
          View Details <ArrowRight className="w-4 h-4 ml-2" />
        </Link>
      </div>
    </div>
  );
}