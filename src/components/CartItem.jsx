// // CartItem.jsx
// import React from 'react';
// import { Plus, Minus, Trash2 } from 'lucide-react';

// export default function CartItem({ item, onUpdateQuantity, onRemoveItem }) {
//   const { id, name, quantity, price, imageUrl } = item;

//   return (
//     <div className="flex flex-col sm:flex-row items-center bg-gray-50 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow duration-300">
//       {/* Item Image */}
//       <div className="flex-shrink-0 mb-4 sm:mb-0 sm:mr-4">
//         <img
//           src={imageUrl || 'https://placehold.co/100x100/E0E0E0/6C757D?text=No+Image'}
//           alt={name}
//           className="w-24 h-24 object-cover rounded-md border border-gray-200"
//         />
//       </div>

//       {/* Item Details and Controls */}
//       <div className="flex-grow text-center sm:text-left mb-4 sm:mb-0">
//         <h3 className="text-lg font-semibold text-gray-800 mb-1">{name}</h3>
//         <p className="text-gray-600 mb-2">Price: Rs. {price.toFixed(2)}</p>
//         <div className="flex items-center justify-center sm:justify-start space-x-2">
//           <button
//             onClick={() => onUpdateQuantity(id, quantity - 1)}
//             disabled={quantity <= 1}
//             className="p-1.5 rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//             aria-label="Decrease quantity"
//           >
//             <Minus className="w-4 h-4" />
//           </button>
//           <span className="font-medium text-lg text-gray-800 w-8 text-center">{quantity}</span>
//           <button
//             onClick={() => onUpdateQuantity(id, quantity + 1)}
//             className="p-1.5 rounded-full bg-green-200 text-green-700 hover:bg-green-300 transition-colors"
//             aria-label="Increase quantity"
//           >
//             <Plus className="w-4 h-4" />
//           </button>
//         </div>
//       </div>

//       {/* Item Subtotal and Remove Button */}
//       <div className="flex flex-col items-center sm:items-end space-y-3 sm:space-y-0 sm:ml-auto">
//         <p className="text-xl font-bold text-green-700 mb-2 sm:mb-0">Rs. {(quantity * price).toFixed(2)}</p>
//         <button
//           onClick={() => onRemoveItem(id)}
//           className="flex items-center px-4 py-2 bg-red-100 text-red-600 rounded-md hover:bg-red-200 transition-colors text-sm font-medium"
//           aria-label={`Remove ${name}`}
//         >
//           <Trash2 className="w-4 h-4 mr-2" /> Remove
//         </button>
//       </div>
//     </div>
//   );
// }


import React from 'react';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom'; // Assuming you might want to link to product detail

export default function CartItem({ item, onIncreaseQuantity, onDecreaseQuantity, onRemoveItem }) {
  // Destructure item properties. Assuming 'image' is the prop for the main image.
  // If your product data uses 'imageUrl', revert 'image' to 'imageUrl' here.
  const { id, name, quantity, price, image } = item;

  return (
    <div className="flex flex-col sm:flex-row items-center bg-gray-50 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow duration-300">
      {/* Item Image - clickable to product detail */}
      <Link to={`/product/${id}`} className="flex-shrink-0 mb-4 sm:mb-0 sm:mr-4">
        <img
          src={image || 'https://placehold.co/100x100/E0E0E0/6C757D?text=No+Image'} // Use 'image' property
          alt={name}
          className="w-24 h-24 object-cover rounded-md border border-gray-200"
        />
      </Link>

      {/* Item Details and Controls */}
      <div className="flex-grow text-center sm:text-left mb-4 sm:mb-0">
        <Link to={`/product/${id}`} className="block">
          <h3 className="text-lg font-semibold text-gray-800 mb-1 hover:text-green-600 transition-colors">{name}</h3>
        </Link>
        <p className="text-gray-600 mb-2">Price: Rs. {price.toFixed(2)}</p>
        <div className="flex items-center justify-center sm:justify-start space-x-2">
          <button
            onClick={onDecreaseQuantity} // Call onDecreaseQuantity directly
            disabled={quantity <= 1} // Disable if quantity is 1
            className="p-1.5 rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label="Decrease quantity"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="font-medium text-lg text-gray-800 w-8 text-center">{quantity}</span>
          <button
            onClick={onIncreaseQuantity} // Call onIncreaseQuantity directly
            className="p-1.5 rounded-full bg-green-200 text-green-700 hover:bg-green-300 transition-colors"
            aria-label="Increase quantity"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Item Subtotal and Remove Button */}
      <div className="flex flex-col items-center sm:items-end space-y-3 sm:space-y-0 sm:ml-auto">
        <p className="text-xl font-bold text-green-700 mb-2 sm:mb-0">Rs. {(quantity * price).toFixed(2)}</p>
        <button
          onClick={onRemoveItem} // Call onRemoveItem directly
          className="flex items-center px-4 py-2 bg-red-100 text-red-600 rounded-md hover:bg-red-200 transition-colors text-sm font-medium"
          aria-label={`Remove ${name}`}
        >
          <Trash2 className="w-4 h-4 mr-2" /> Remove
        </button>
      </div>
    </div>
  );
}