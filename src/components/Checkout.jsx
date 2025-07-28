// import React from 'react'
// import { Link } from 'react-router-dom'

// const Checkout = () => {
//   return (
//     <div className="min-h-screen flex items-center justify-center">
//   <div className="w-full max-w-3xl mx-auto p-8">
//     <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md border dark:border-gray-700">
//       <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Checkout</h1>
//       {/* Shipping Address */}
//       <div className="mb-6">
//         <h2 className="text-xl font-semibold text-gray-700 dark:text-white mb-2">Shipping Address</h2>
//         <div className="grid grid-cols-2 gap-4">
//           <div>
//             <label htmlFor="first_name" className="block text-gray-700 dark:text-white mb-1">First Name</label>
//             <input type="text" id="first_name" className="w-full rounded-lg border py-2 px-3 dark:bg-gray-700 dark:text-white dark:border-none" />
//           </div>
//           <div>
//             <label htmlFor="last_name" className="block text-gray-700 dark:text-white mb-1">Last Name</label>
//             <input type="text" id="last_name" className="w-full rounded-lg border py-2 px-3 dark:bg-gray-700 dark:text-white dark:border-none" />
//           </div>
//         </div>
//         <div className="mt-4">
//           <label htmlFor="address" className="block text-gray-700 dark:text-white mb-1">Address</label>
//           <input type="text" id="address" className="w-full rounded-lg border py-2 px-3 dark:bg-gray-700 dark:text-white dark:border-none" />
//         </div>
//         <div className="mt-4">
//           <label htmlFor="city" className="block text-gray-700 dark:text-white mb-1">City</label>
//           <input type="text" id="city" className="w-full rounded-lg border py-2 px-3 dark:bg-gray-700 dark:text-white dark:border-none" />
//         </div>
//         <div className="grid grid-cols-2 gap-4 mt-4">
//           <div>
//             <label htmlFor="state" className="block text-gray-700 dark:text-white mb-1">State</label>
//             <input type="text" id="state" className="w-full rounded-lg border py-2 px-3 dark:bg-gray-700 dark:text-white dark:border-none" />
//           </div>
//           <div>
//             <label htmlFor="zip" className="block text-gray-700 dark:text-white mb-1">ZIP Code</label>
//             <input type="text" id="zip" className="w-full rounded-lg border py-2 px-3 dark:bg-gray-700 dark:text-white dark:border-none" />
//           </div>
//         </div>
//       </div>
//       {/* Payment Information */}
//       <div>
//         <h2 className="text-xl font-semibold text-gray-700 dark:text-white mb-2">Payment Information</h2>
//         <div className="mt-4">
//           <label htmlFor="card_number" className="block text-gray-700 dark:text-white mb-1">Card Number</label>
//           <input type="text" id="card_number" className="w-full rounded-lg border py-2 px-3 dark:bg-gray-700 dark:text-white dark:border-none" />
//         </div>
//         <div className="grid grid-cols-2 gap-4 mt-4">
//           <div>
//             <label htmlFor="exp_date" className="block text-gray-700 dark:text-white mb-1">Expiration Date</label>
//             <input type="text" id="exp_date" className="w-full rounded-lg border py-2 px-3 dark:bg-gray-700 dark:text-white dark:border-none" />
//           </div>
//           <div>
//             <label htmlFor="cvv" className="block text-gray-700 dark:text-white mb-1">CVV</label>
//             <input type="text" id="cvv" className="w-full rounded-lg border py-2 px-3 dark:bg-gray-700 dark:text-white dark:border-none" />
//           </div>
//         </div>
//       </div>
//       <div className="mt-8 flex justify-end">
//         <Link to='/order-history'>
//             <button className="bg-teal-500 text-white px-4 py-2 rounded-lg hover:bg-teal-700 dark:bg-teal-600 dark:text-white dark:hover:bg-teal-900 cursor-pointer"
//             >
//               Place Order
//             </button>
//         </Link>
      
//       </div>
//     </div>
//   </div>
// </div>

//   )
// }

// export default Checkout



// import React, { useState } from 'react';
// import { MapPin, CreditCard, ShoppingCart, CheckCircle, Loader2, XCircle } from 'lucide-react';

// export default function Checkout() {
//   // --- State for Form Data ---
//   const [shippingInfo, setShippingInfo] = useState({
//     fullName: '',
//     address: '',
//     city: '',
//     zipCode: '',
//     country: '',
//   });

//   const [paymentInfo, setPaymentInfo] = useState({
//     cardNumber: '',
//     expiryDate: '',
//     cvv: '',
//   });

//   // --- State for UI Feedback ---
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [orderPlaced, setOrderPlaced] = useState(false);
//   const [error, setError] = useState(null);

//   // --- Simulated Cart Data (In a real app, this would come from global state like Context/Redux) ---
//   const [cartItems] = useState([
//     { id: 'prod1', name: 'Peace Lily', quantity: 1, price: 1200.00, imageUrl: 'https://images.unsplash.com/photo-1594738520037-88f1ac55543d?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
//     { id: 'prod3', name: 'Snake Plant', quantity: 2, price: 950.00, imageUrl: 'https://images.unsplash.com/photo-1616782299775-812030f2ee85?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
//     { id: 'prod7', name: 'Garden Vase', quantity: 1, price: 1800.00, imageUrl: 'https://i.pinimg.com/1200x/be/d2/73/bed273cff7d22c8539c1cac1e974bba3.jpg' },
//   ]);

//   const shippingCost = 150.00; // Example fixed shipping cost
//   const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
//   const total = subtotal + shippingCost;

//   // --- Input Change Handlers ---
//   const handleShippingChange = (e) => {
//     const { name, value } = e.target;
//     setShippingInfo(prev => ({ ...prev, [name]: value }));
//   };

//   const handlePaymentChange = (e) => {
//     const { name, value } = e.target;
//     setPaymentInfo(prev => ({ ...prev, [name]: value }));
//   };

//   // --- Form Validation (Basic) ---
//   const validateForm = () => {
//     const { fullName, address, city, zipCode, country } = shippingInfo;
//     const { cardNumber, expiryDate, cvv } = paymentInfo;

//     if (!fullName || !address || !city || !zipCode || !country) {
//       setError('Please fill in all shipping details.');
//       return false;
//     }
//     if (!cardNumber || !expiryDate || !cvv) {
//       setError('Please fill in all payment details.');
//       return false;
//     }
//     // Basic card number length check (very simplistic)
//     if (cardNumber.replace(/\s/g, '').length < 16) {
//       setError('Card number must be at least 16 digits.');
//       return false;
//     }
//     // Basic expiry date format check (MM/YY)
//     if (!/^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(expiryDate)) {
//       setError('Expiry date must be in MM/YY format.');
//       return false;
//     }
//     if (cvv.length < 3 || cvv.length > 4) {
//       setError('CVV must be 3 or 4 digits.');
//       return false;
//     }

//     setError(null); // Clear any previous errors
//     return true;
//   };

//   // --- Handle Place Order ---
//   const handlePlaceOrder = async () => {
//     if (!validateForm()) {
//       return;
//     }

//     setIsProcessing(true);
//     setError(null); // Clear previous errors

//     try {
//       // Simulate API call to process order
//       await new Promise(resolve => setTimeout(resolve, 2000)); // 2-second delay

//       // Simulate success or failure
//       const success = Math.random() > 0.1; // 90% chance of success

//       if (success) {
//         setOrderPlaced(true);
//         // In a real app, you would clear the cart here
//         // and redirect to an order confirmation page.
//       } else {
//         throw new Error('Payment processing failed. Please try again.');
//       }
//     } catch (err) {
//       setError(err.message || 'An unexpected error occurred during checkout.');
//     } finally {
//       setIsProcessing(false);
//     }
//   };

//   // --- Render Success State ---
//   if (orderPlaced) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 p-4">
//         <div className="bg-white rounded-lg shadow-xl p-8 md:p-12 text-center max-w-md w-full">
//           <CheckCircle className="w-20 h-20 text-green-600 mx-auto mb-6 animate-bounce" />
//           <h2 className="text-3xl font-bold text-green-800 mb-4">Order Placed Successfully!</h2>
//           <p className="text-gray-700 mb-6">
//             Thank you for your purchase. Your order <span className="font-semibold">#{Math.floor(Math.random() * 1000000)}</span> has been confirmed and will be processed shortly.
//           </p>
//           <div className="flex flex-col sm:flex-row justify-center gap-4">
//             <a
//               href="/order-history"
//               className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition-colors duration-300"
//             >
//               View Order History
//             </a>
//             <a
//               href="/products"
//               className="px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg shadow-md hover:bg-gray-100 transition-colors duration-300"
//             >
//               Continue Shopping
//             </a>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // --- Render Main Checkout Form ---
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50 p-4 sm:p-6 lg:p-8 font-sans">
//       <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden">
//         <h1 className="text-3xl md:text-4xl font-extrabold text-center text-green-800 py-8 md:py-10 border-b border-gray-200">
//           Secure Checkout
//         </h1>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-6 md:p-8">
//           {/* Shipping Information */}
//           <div className="lg:col-span-2 bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
//             <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
//               <MapPin className="w-6 h-6 mr-3 text-emerald-600" /> Shipping Address
//             </h2>
//             <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div className="md:col-span-2">
//                 <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
//                 <input
//                   type="text"
//                   id="fullName"
//                   name="fullName"
//                   value={shippingInfo.fullName}
//                   onChange={handleShippingChange}
//                   className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200"
//                   placeholder="John Doe"
//                   required
//                 />
//               </div>
//               <div className="md:col-span-2">
//                 <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">Address</label>
//                 <input
//                   type="text"
//                   id="address"
//                   name="address"
//                   value={shippingInfo.address}
//                   onChange={handleShippingChange}
//                   className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200"
//                   placeholder="123 Plant Lover Lane"
//                   required
//                 />
//               </div>
//               <div>
//                 <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">City</label>
//                 <input
//                   type="text"
//                   id="city"
//                   name="city"
//                   value={shippingInfo.city}
//                   onChange={handleShippingChange}
//                   className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200"
//                   placeholder="Greenville"
//                   required
//                 />
//               </div>
//               <div>
//                 <label htmlFor="zipCode" className="block text-sm font-medium text-gray-700 mb-1">Zip Code</label>
//                 <input
//                   type="text"
//                   id="zipCode"
//                   name="zipCode"
//                   value={shippingInfo.zipCode}
//                   onChange={handleShippingChange}
//                   className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200"
//                   placeholder="12345"
//                   required
//                 />
//               </div>
//               <div className="md:col-span-2">
//                 <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">Country</label>
//                 <select
//                   id="country"
//                   name="country"
//                   value={shippingInfo.country}
//                   onChange={handleShippingChange}
//                   className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200 bg-white"
//                   required
//                 >
//                   <option value="">Select Country</option>
//                   <option value="USA">United States</option>
//                   <option value="Canada">Canada</option>
//                   <option value="UK">United Kingdom</option>
//                   <option value="Australia">Australia</option>
//                   <option value="Nepal">Nepal</option>
//                   {/* Add more countries as needed */}
//                 </select>
//               </div>
//             </form>
//           </div>

//           {/* Payment Information & Order Summary */}
//           <div className="lg:col-span-1 flex flex-col space-y-8">
//             {/* Payment Method */}
//             <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
//               <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
//                 <CreditCard className="w-6 h-6 mr-3 text-emerald-600" /> Payment Method
//               </h2>
//               <form className="grid grid-cols-1 gap-4">
//                 <div>
//                   <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
//                   <input
//                     type="text"
//                     id="cardNumber"
//                     name="cardNumber"
//                     value={paymentInfo.cardNumber}
//                     onChange={handlePaymentChange}
//                     className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200"
//                     placeholder="XXXX XXXX XXXX XXXX"
//                     maxLength="19" // Max length for typical card numbers with spaces
//                     required
//                   />
//                 </div>
//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-1">Expiry Date (MM/YY)</label>
//                     <input
//                       type="text"
//                       id="expiryDate"
//                       name="expiryDate"
//                       value={paymentInfo.expiryDate}
//                       onChange={handlePaymentChange}
//                       className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200"
//                       placeholder="MM/YY"
//                       maxLength="5"
//                       required
//                     />
//                   </div>
//                   <div>
//                     <label htmlFor="cvv" className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
//                     <input
//                       type="text"
//                       id="cvv"
//                       name="cvv"
//                       value={paymentInfo.cvv}
//                       onChange={handlePaymentChange}
//                       className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200"
//                       placeholder="123"
//                       maxLength="4"
//                       required
//                     />
//                   </div>
//                 </div>
//               </form>
//             </div>

//             {/* Order Summary */}
//             <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
//               <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
//                 <ShoppingCart className="w-6 h-6 mr-3 text-emerald-600" /> Order Summary
//               </h2>
//               <ul className="space-y-4 mb-6">
//                 {cartItems.map(item => (
//                   <li key={item.id} className="flex items-center justify-between border-b border-gray-100 pb-2">
//                     <div className="flex items-center">
//                       <img src={item.imageUrl} alt={item.name} className="w-12 h-12 object-cover rounded-md mr-3" />
//                       <div>
//                         <p className="font-medium text-gray-800">{item.name}</p>
//                         <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
//                       </div>
//                     </div>
//                     <p className="font-semibold text-gray-800">Rs. {(item.price * item.quantity).toFixed(2)}</p>
//                   </li>
//                 ))}
//               </ul>

//               <div className="space-y-2 border-t border-gray-200 pt-4 mt-4">
//                 <div className="flex justify-between text-gray-700">
//                   <span>Subtotal:</span>
//                   <span>Rs. {subtotal.toFixed(2)}</span>
//                 </div>
//                 <div className="flex justify-between text-gray-700">
//                   <span>Shipping:</span>
//                   <span>Rs. {shippingCost.toFixed(2)}</span>
//                 </div>
//                 <div className="flex justify-between font-bold text-xl text-green-800 border-t border-gray-300 pt-3 mt-3">
//                   <span>Order Total:</span>
//                   <span>Rs. {total.toFixed(2)}</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Error Message */}
//         {error && (
//           <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md relative mx-6 md:mx-8 mb-6" role="alert">
//             <strong className="font-bold">Error!</strong>
//             <span className="block sm:inline ml-2">{error}</span>
//             <span className="absolute top-0 bottom-0 right-0 px-4 py-3 cursor-pointer" onClick={() => setError(null)}>
//               <XCircle className="w-5 h-5" />
//             </span>
//           </div>
//         )}

//         {/* Place Order Button */}
//         <div className="p-6 md:p-8 border-t border-gray-200 text-center">
//           <button
//             onClick={handlePlaceOrder}
//             disabled={isProcessing}
//             className={`w-full max-w-md px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 flex items-center justify-center mx-auto cursor-pointer
//               ${isProcessing
//                 ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
//                 : 'bg-gradient-to-r from-emerald-500 to-emerald-700 text-white shadow-lg hover:shadow-xl hover:from-emerald-600 hover:to-emerald-800 transform hover:scale-105'
//               }`}
//           >
//             {isProcessing ? (
//               <>
//                 <Loader2 className="w-6 h-6 mr-3 animate-spin" />
//                 Processing Order...
//               </>
//             ) : (
//               'Place Order'
//             )}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState, useContext } from 'react';
import { MapPin, CreditCard, ShoppingCart, CheckCircle, Loader2, XCircle } from 'lucide-react';
import { CartContext } from '../context/CartContext'; 
import { Link } from 'react-router-dom';

export default function Checkout() {
  // --- State for Form Data ---
  const [shippingInfo, setShippingInfo] = useState({
    fullName: '',
    address: '',
    city: '',
    zipCode: '',
    country: '',
  });

  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  });

  // --- State for UI Feedback ---
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderPlacedSuccess, setOrderPlacedSuccess] = useState(false); // Renamed to avoid conflict with placeOrder function
  const [error, setError] = useState(null);

  // --- Use Cart Context for Cart Data and Functions ---
  const { cartItems, cartTotal, placeOrder: contextPlaceOrder } = useContext(CartContext);

  // You defined shippingCost inside the previous Checkout component.
  // For a dynamic application, you might want to calculate this based on
  // the shipping address (e.g., country, zip code) or make it a global
  // constant in your context if it's fixed. For now, we'll keep it here
  // as it's not part of your provided CartContext.
  const shippingCost = 150.00; // Example fixed shipping cost

  // Calculate the final total including shipping
  const finalTotal = parseFloat(cartTotal) + shippingCost; // Ensure cartTotal is treated as a number

  // --- Input Change Handlers ---
  const handleShippingChange = (e) => {
    const { name, value } = e.target;
    setShippingInfo(prev => ({ ...prev, [name]: value }));
  };

  const handlePaymentChange = (e) => {
    const { name, value } = e.target;
    // Basic formatting for card number (add space every 4 digits)
    if (name === 'cardNumber') {
      const formattedValue = value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim();
      setPaymentInfo(prev => ({ ...prev, [name]: formattedValue }));
    } else {
      setPaymentInfo(prev => ({ ...prev, [name]: value }));
    }
  };

  // --- Form Validation (Basic) ---
  const validateForm = () => {
    const { fullName, address, city, zipCode, country } = shippingInfo;
    const { cardNumber, expiryDate, cvv } = paymentInfo;

    if (!fullName || !address || !city || !zipCode || !country) {
      setError('Please fill in all shipping details.');
      return false;
    }
    if (!cardNumber || !expiryDate || !cvv) {
      setError('Please fill in all payment details.');
      return false;
    }
    // Basic card number length check (very simplistic)
    if (cardNumber.replace(/\s/g, '').length < 16) {
      setError('Card number must be 16 digits.'); // Typically 16 digits
      return false;
    }
    // Basic expiry date format check (MM/YY)
    if (!/^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(expiryDate)) {
      setError('Expiry date must be in MM/YY format (e.g., 12/25).');
      return false;
    }
    const [month, year] = expiryDate.split('/').map(Number);
    const currentYear = new Date().getFullYear() % 100; // Get last two digits of current year
    const currentMonth = new Date().getMonth() + 1; // Month is 0-indexed

    if (year < currentYear || (year === currentYear && month < currentMonth)) {
      setError('Expiry date cannot be in the past.');
      return false;
    }

    if (cvv.length < 3 || cvv.length > 4) {
      setError('CVV must be 3 or 4 digits.');
      return false;
    }

    setError(null); // Clear any previous errors
    return true;
  };

  // --- Handle Place Order ---
  const handlePlaceOrder = async () => {
    if (cartItems.length === 0) {
      setError('Your cart is empty. Please add items before checking out.');
      return;
    }

    if (!validateForm()) {
      return;
    }

    setIsProcessing(true);
    setError(null); // Clear previous errors

    try {
      // Simulate API call to process order (e.g., sending shippingInfo, paymentInfo, cartItems to backend)
      // In a real application, you'd send this data to your server.
      console.log('Processing order with:', { shippingInfo, paymentInfo, cartItems, finalTotal });

      await new Promise(resolve => setTimeout(resolve, 2000)); // 2-second delay for simulation

      // Simulate success or failure from a payment gateway/backend
      const success = Math.random() > 0.1; // 90% chance of success

      if (success) {
        // Call the global placeOrder function from CartContext
        contextPlaceOrder(); // This will clear the cart and add to order history
        setOrderPlacedSuccess(true);
      } else {
        throw new Error('Payment processing failed. Please try again or use a different card.');
      }
    } catch (err) {
      setError(err.message || 'An unexpected error occurred during checkout.');
    } finally {
      setIsProcessing(false);
    }
  };

  // --- Render Success State ---
  if (orderPlacedSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 p-4">
        <div className="bg-white rounded-lg shadow-xl p-8 md:p-12 text-center max-w-md w-full">
          <CheckCircle className="w-20 h-20 text-green-600 mx-auto mb-6 animate-bounce" />
          <h2 className="text-3xl font-bold text-green-800 mb-4">Order Placed Successfully!</h2>
          <p className="text-gray-700 mb-6">
            Thank you for your purchase. Your order <span className="font-semibold">#{Math.floor(Math.random() * 1000000)}</span> has been confirmed and will be processed shortly.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/order-history"
              className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition-colors duration-300"
            >
              View Order History
            </Link>
            <Link
              to="/products"
              className="px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg shadow-md hover:bg-gray-100 transition-colors duration-300"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // --- Render Main Checkout Form ---
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50 p-4 sm:p-6 lg:p-8 font-sans">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden">
        <h1 className="text-3xl md:text-4xl font-extrabold text-center text-green-800 py-8 md:py-10 border-b border-gray-200">
          Secure Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-6 md:p-8">
          {/* Shipping Information */}
          <div className="lg:col-span-2 bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <MapPin className="w-6 h-6 mr-3 text-emerald-600" /> Shipping Address
            </h2>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={shippingInfo.fullName}
                  onChange={handleShippingChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={shippingInfo.address}
                  onChange={handleShippingChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200"
                  placeholder="123 Plant Lover Lane"
                  required
                />
              </div>
              <div>
                <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">City</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={shippingInfo.city}
                  onChange={handleShippingChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200"
                  placeholder="Greenville"
                  required
                />
              </div>
              <div>
                <label htmlFor="zipCode" className="block text-sm font-medium text-gray-700 mb-1">Zip Code</label>
                <input
                  type="text"
                  id="zipCode"
                  name="zipCode"
                  value={shippingInfo.zipCode}
                  onChange={handleShippingChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200"
                  placeholder="12345"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                <select
                  id="country"
                  name="country"
                  value={shippingInfo.country}
                  onChange={handleShippingChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200 bg-white"
                  required
                >
                  <option value="">Select Country</option>
                  <option value="USA">United States</option>
                  <option value="Canada">Canada</option>
                  <option value="UK">United Kingdom</option>
                  <option value="Australia">Australia</option>
                  <option value="Nepal">Nepal</option>
                  {/* Add more countries as needed */}
                </select>
              </div>
            </form>
          </div>

          {/* Payment Information & Order Summary */}
          <div className="lg:col-span-1 flex flex-col space-y-8">
            {/* Payment Method */}
            <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <CreditCard className="w-6 h-6 mr-3 text-emerald-600" /> Payment Method
              </h2>
              <form className="grid grid-cols-1 gap-4">
                <div>
                  <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                  <input
                    type="text"
                    id="cardNumber"
                    name="cardNumber"
                    value={paymentInfo.cardNumber}
                    onChange={handlePaymentChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200"
                    placeholder="XXXX XXXX XXXX XXXX"
                    maxLength="19" // Max length for typical card numbers with spaces
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-1">Expiry Date (MM/YY)</label>
                    <input
                      type="text"
                      id="expiryDate"
                      name="expiryDate"
                      value={paymentInfo.expiryDate}
                      onChange={handlePaymentChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200"
                      placeholder="MM/YY"
                      maxLength="5"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="cvv" className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                    <input
                      type="text"
                      id="cvv"
                      name="cvv"
                      value={paymentInfo.cvv}
                      onChange={handlePaymentChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200"
                      placeholder="123"
                      maxLength="4"
                      required
                    />
                  </div>
                </div>
              </form>
            </div>

            {/* Order Summary */}
            <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <ShoppingCart className="w-6 h-6 mr-3 text-emerald-600" /> Order Summary
              </h2>
              <ul className="space-y-4 mb-6">
                {cartItems.length > 0 ? (
                  cartItems.map(item => (
                    <li key={item.id} className="flex items-center justify-between border-b border-gray-100 pb-2">
                      <div className="flex items-center">
                        <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-md mr-3" />
                        <div>
                          <p className="font-medium text-gray-800">{item.name}</p>
                          <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <p className="font-semibold text-gray-800">Rs. {(item.price * item.quantity).toFixed(2)}</p>
                    </li>
                  ))
                ) : (
                  <li className="text-gray-600 text-center py-4">Your cart is empty.</li>
                )}
              </ul>

              <div className="space-y-2 border-t border-gray-200 pt-4 mt-4">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal:</span>
                  <span>Rs. {parseFloat(cartTotal).toFixed(2)}</span> {/* Use cartTotal from context */}
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping:</span>
                  <span>Rs. {shippingCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-xl text-green-800 border-t border-gray-300 pt-3 mt-3">
                  <span>Order Total:</span>
                  <span>Rs. {finalTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md relative mx-6 md:mx-8 mb-6" role="alert">
            <strong className="font-bold">Error!</strong>
            <span className="block sm:inline ml-2">{error}</span>
            <span className="absolute top-0 bottom-0 right-0 px-4 py-3 cursor-pointer" onClick={() => setError(null)}>
              <XCircle className="w-5 h-5" />
            </span>
          </div>
        )}

        {/* Place Order Button */}
        <div className="p-6 md:p-8 border-t border-gray-200 text-center">
          <button
            onClick={handlePlaceOrder}
            disabled={isProcessing || cartItems.length === 0} 
            className={`w-full max-w-md px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 flex items-center justify-center mx-auto cursor-pointer
              ${isProcessing || cartItems.length === 0
                ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                : 'bg-gradient-to-r from-emerald-500 to-emerald-700 text-white shadow-lg hover:shadow-xl hover:from-emerald-600 hover:to-emerald-800 transform hover:scale-105'
              }`}
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-6 h-6 mr-3 animate-spin" />
                Processing Order...
              </>
            ) : (
              'Place Order'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
