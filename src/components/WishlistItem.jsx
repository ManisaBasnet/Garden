// import React from 'react';
// import { XCircle } from 'lucide-react';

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

//       {/* Item Image */}
//       <div className="w-full h-48 sm:h-56 md:h-64 overflow-hidden">
//         <img
//           src={imageUrl || 'https://via.placeholder.com/400x300?text=No+Image'} // Placeholder if no image
//           alt={name}
//           className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
//         />
//       </div>

//       {/* Item Details */}
//       <div className="p-4 flex flex-col items-start">
//         <h3 className="text-lg font-semibold text-gray-800 mb-1 leading-tight">
//           {name}
//         </h3>
//         <p className="text-xl font-bold text-green-700 mt-2">
//           Rs. {price.toFixed(2)} {/* Format price to 2 decimal places */}
//         </p>
//         {/* You can add more details here if needed, e.g., product short description, category */}
//         {/* <p className="text-sm text-gray-500 mt-2 line-clamp-2">{item.description}</p> */}
//       </div>
//     </div>
//   );
// }



import React from 'react';
import { XCircle, ShoppingCart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom'; // Import Link for navigation

export default function WishlistItem({ item, onRemove }) {
  const { id, name, price, imageUrl } = item; // Destructure item properties

  return (
    <div className="relative bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden group">
      {/* Remove Button */}
      <button
        onClick={() => onRemove(id)}
        className="absolute top-3 right-3 p-1 bg-white rounded-full shadow-md text-gray-500 hover:text-red-600 hover:bg-red-50 transition-all duration-300 z-10"
        aria-label={`Remove ${name} from wishlist`}
      >
        <XCircle className="w-6 h-6" />
      </button>

      {/* Item Image - clickable to product detail */}
      <Link to={`/product/${id}`} className="block">
        <div className="w-full h-48 sm:h-56 md:h-64 overflow-hidden">
          <img
            src={imageUrl || 'https://placehold.co/400x300/E0E0E0/6C757D?text=No+Image'} // Placeholder if no image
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
        
        {/* Add to Cart Button - navigates to product detail page */}
        <Link
          to={`/product/${id}`} // Navigate to the product detail page
          className="mt-4 w-full inline-flex items-center justify-center px-4 py-2 bg-green-600 text-white font-semibold rounded-md shadow-md hover:bg-green-700 transition-colors duration-300 text-sm"
        >
          <ShoppingCart className="w-4 h-4 mr-2" /> View Details & Add to Cart
        </Link>
      </div>
    </div>
  );
}