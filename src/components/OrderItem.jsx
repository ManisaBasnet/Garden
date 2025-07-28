// // OrderItem.jsx
// import React, { useState } from 'react';
// import { ChevronDown, ChevronUp, Package, Clock, CheckCircle, XCircle } from 'lucide-react';

// export default function OrderItem({ order }) {
//   const [isExpanded, setIsExpanded] = useState(false);

//   const toggleExpand = () => {
//     setIsExpanded(!isExpanded);
//   };

//   // Helper function to get status styling
//   const getStatusClasses = (status) => {
//     switch (status) {
//       case 'Delivered':
//         return 'bg-green-100 text-green-800';
//       case 'Processing':
//         return 'bg-yellow-100 text-yellow-800';
//       case 'Cancelled':
//         return 'bg-red-100 text-red-800';
//       default:
//         return 'bg-gray-100 text-gray-800';
//     }
//   };

//   // Helper function to get status icon
//   const getStatusIcon = (status) => {
//     switch (status) {
//       case 'Delivered':
//         return <CheckCircle className="w-4 h-4 mr-1" />;
//       case 'Processing':
//         return <Clock className="w-4 h-4 mr-1" />;
//       case 'Cancelled':
//         return <XCircle className="w-4 h-4 mr-1" />;
//       default:
//         return <Package className="w-4 h-4 mr-1" />;
//     }
//   };

//   return (
//     <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
//       {/* Order Summary Header */}
//       <div
//         className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 md:p-6 cursor-pointer"
//         onClick={toggleExpand}
//       >
//         <div className="flex-grow mb-4 md:mb-0">
//           <h3 className="text-lg font-semibold text-gray-800 flex items-center">
//             <Package className="w-5 h-5 mr-2 text-green-600" />
//             Order ID: <span className="ml-2 text-green-700">{order.id}</span>
//           </h3>
//           <p className="text-sm text-gray-600 mt-1">
//             Order Date: <span className="font-medium">{order.date}</span>
//           </p>
//         </div>

//         <div className="flex items-center space-x-4 md:space-x-6">
//           <div className={`px-3 py-1 rounded-full text-sm font-semibold flex items-center ${getStatusClasses(order.status)}`}>
//             {getStatusIcon(order.status)}
//             {order.status}
//           </div>
//           <p className="text-xl font-bold text-green-800">
//             Rs. {order.total.toFixed(2)}
//           </p>
//           <button
//             className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-200"
//             aria-expanded={isExpanded}
//             aria-label={isExpanded ? "Collapse order details" : "Expand order details"}
//           >
//             {isExpanded ? (
//               <ChevronUp className="w-5 h-5 text-gray-600" />
//             ) : (
//               <ChevronDown className="w-5 h-5 text-gray-600" />
//             )}
//           </button>
//         </div>
//       </div>

//       {/* Order Items Details (Expandable) */}
//       {isExpanded && (
//         <div className="border-t border-gray-200 px-4 py-4 md:px-6 md:py-5 bg-gray-50">
//           <h4 className="text-md font-semibold text-gray-700 mb-3">Items in this order:</h4>
//           <ul className="space-y-3">
//             {order.items.map((item) => (
//               <li key={item.id} className="flex items-center space-x-4 bg-white p-3 rounded-md shadow-sm">
//                 <img
//                   src={item.imageUrl || 'https://via.placeholder.com/60x60?text=Item'}
//                   alt={item.name}
//                   className="w-16 h-16 object-cover rounded-md"
//                 />
//                 <div className="flex-grow">
//                   <p className="font-medium text-gray-800">{item.name}</p>
//                   <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
//                 </div>
//                 <p className="font-semibold text-green-700">Rs. {item.price.toFixed(2)}</p>
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// }


// import React, { useState } from 'react';
// import { ChevronDown, ChevronUp, Package, Clock, CheckCircle, XCircle } from 'lucide-react';
// import { Link } from 'react-router-dom'; // Import Link for navigation to product detail

// export default function OrderItem({ order }) {
//   const [isExpanded, setIsExpanded] = useState(false);

//   const toggleExpand = () => {
//     setIsExpanded(!isExpanded);
//   };

//   // Helper function to get status styling
//   const getStatusClasses = (status) => {
//     switch (status) {
//       case 'Delivered':
//         return 'bg-green-100 text-green-800';
//       case 'Processing':
//         return 'bg-yellow-100 text-yellow-800';
//       case 'Cancelled':
//         return 'bg-red-100 text-red-800';
//       default:
//         return 'bg-gray-100 text-gray-800';
//     }
//   };

//   // Helper function to get status icon
//   const getStatusIcon = (status) => {
//     switch (status) {
//       case 'Delivered':
//         return <CheckCircle className="w-4 h-4 mr-1" />;
//       case 'Processing':
//         return <Clock className="w-4 h-4 mr-1" />;
//       case 'Cancelled':
//         return <XCircle className="w-4 h-4 mr-1" />;
//       default:
//         return <Package className="w-4 h-4 mr-1" />;
//     }
//   };

//   return (
//     <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
//       {/* Order Summary Header */}
//       <div
//         className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 md:p-6 cursor-pointer"
//         onClick={toggleExpand}
//       >
//         <div className="flex-grow mb-4 md:mb-0">
//           <h3 className="text-lg font-semibold text-gray-800 flex items-center">
//             <Package className="w-5 h-5 mr-2 text-green-600" />
//             Order ID: <span className="ml-2 text-green-700">{order.id}</span>
//           </h3>
//           <p className="text-sm text-gray-600 mt-1">
//             Order Date: <span className="font-medium">{order.date}</span>
//           </p>
//         </div>

//         <div className="flex items-center space-x-4 md:space-x-6">
//           <div className={`px-3 py-1 rounded-full text-sm font-semibold flex items-center ${getStatusClasses(order.status)}`}>
//             {getStatusIcon(order.status)}
//             {order.status}
//           </div>
//           <p className="text-xl font-bold text-green-800">
//             Rs. {order.total.toFixed(2)}
//           </p>
//           <button
//             className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-200"
//             aria-expanded={isExpanded}
//             aria-label={isExpanded ? "Collapse order details" : "Expand order details"}
//           >
//             {isExpanded ? (
//               <ChevronUp className="w-5 h-5 text-gray-600" />
//             ) : (
//               <ChevronDown className="w-5 h-5 text-gray-600" />
//             )}
//           </button>
//         </div>
//       </div>

//       {/* Order Items Details (Expandable) */}
//       {isExpanded && (
//         <div className="border-t border-gray-200 px-4 py-4 md:px-6 md:py-5 bg-gray-50">
//           <h4 className="text-md font-semibold text-gray-700 mb-3">Items in this order:</h4>
//           <ul className="space-y-3">
//             {order.items.map((item) => (
//               <li key={item.id} className="flex items-center space-x-4 bg-white p-3 rounded-md shadow-sm">
//                 <Link to={`/product/${item.id}`} className="flex-shrink-0"> {/* Link to product detail */}
//                   <img
//                     src={item.image || 'https://via.placeholder.com/60x60?text=Item'} // Changed from item.imageUrl to item.image
//                     alt={item.name}
//                     className="w-16 h-16 object-cover rounded-md"
//                   />
//                 </Link>
//                 <div className="flex-grow">
//                   <Link to={`/product/${item.id}`} className="block"> {/* Link for name too */}
//                     <p className="font-medium text-gray-800 hover:text-green-600 transition-colors">{item.name}</p>
//                   </Link>
//                   <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
//                 </div>
//                 <p className="font-semibold text-green-700">Rs. {item.price.toFixed(2)}</p>
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// }


import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Package, Clock, CheckCircle, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom'; // Import Link for navigation to product detail

export default function OrderItem({ order }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  // Helper function to get status styling
  const getStatusClasses = (status) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-800';
      case 'Processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Helper function to get status icon
  const getStatusIcon = (status) => {
    switch (status) {
      case 'Delivered':
        return <CheckCircle className="w-4 h-4 mr-1" />;
      case 'Processing':
        return <Clock className="w-4 h-4 mr-1" />;
      case 'Cancelled':
        return <XCircle className="w-4 h-4 mr-1" />;
      default:
        return <Package className="w-4 h-4 mr-1" />;
    }
  };

  // total amount of order history product
  // const displayTotal = order?.total ? parseFloat(order.total).toFixed(2) : '0.00';
  const displayTotal = order?.totalAmount ? parseFloat(order.totalAmount).toFixed(2) : '0.00';

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      {/* Order Summary Header */}
      <div
        className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 md:p-6 cursor-pointer"
        onClick={toggleExpand}
      >
        <div className="flex-grow mb-4 md:mb-0">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center">
            <Package className="w-5 h-5 mr-2 text-green-600" />
            Order ID: <span className="ml-2 text-green-700">{order.id}</span>
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            Order Date: <span className="font-medium">{order.date}</span>
          </p>
        </div>

        <div className="flex items-center space-x-4 md:space-x-6">
          <div className={`px-3 py-1 rounded-full text-sm font-semibold flex items-center ${getStatusClasses(order.status)}`}>
            {getStatusIcon(order.status)}
            {order.status}
          </div>
          <p className="text-xl font-bold text-green-800">
            Rs. {displayTotal} {/* Using the displayTotal variable */}
          </p>
          <button
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-200"
            aria-expanded={isExpanded}
            aria-label={isExpanded ? "Collapse order details" : "Expand order details"}
          >
            {isExpanded ? (
              <ChevronUp className="w-5 h-5 text-gray-600" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-600" />
            )}
          </button>
        </div>
      </div>

      {/* Order Items Details (Expandable) */}
      {isExpanded && (
        <div className="border-t border-gray-200 px-4 py-4 md:px-6 md:py-5 bg-gray-50">
          <h4 className="text-md font-semibold text-gray-700 mb-3">Items in this order:</h4>
          <ul className="space-y-3">
            {order.items.map((item) => (
              <li key={item.id} className="flex items-center space-x-4 bg-white p-3 rounded-md shadow-sm">
                <Link to={`/product/${item.id}`} className="flex-shrink-0">
                  <img
                    src={item.imageUrl || item.image || 'https://via.placeholder.com/60x60?text=No+Image'} // Added item.imageUrl check first
                    alt={item.name || 'Product Image'} // Added robustness for alt text
                    className="w-16 h-16 object-cover rounded-md"
                  />
                </Link>
                <div className="flex-grow">
                  <Link to={`/product/${item.id}`} className="block">
                    <p className="font-medium text-gray-800 hover:text-green-600 transition-colors">{item.name || 'Unknown Product'}</p> {/* Added robustness */}
                  </Link>
                  <p className="text-sm text-gray-600">Quantity: {item.quantity || 0}</p> {/* Added robustness */}
                </div>
                {/* FIXED LINE 168: Ensure price is a number before toFixed */}
                <p className="font-semibold text-green-700">Rs. {(parseFloat(item.price) || 0).toFixed(2)}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}