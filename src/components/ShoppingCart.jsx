// // import React from 'react'
// // import { Link } from 'react-router-dom'

// // const ShoppingCart = () => {
// //   return (
// //      <div>
// //       <section class="w-full bg-white  py-9 px-8">
// //   <h1
// //     class="text-center  text-[32px] font-semibold leading-[38px]"
// //   >
// //     My Shopping Cart
// //   </h1>
// //   <div class="flex items-start mt-8 gap-6">
// //     <div class="bg-white p-4 w-[800px] rounded-xl">
// //       <table class="w-full bg-white rounded-xl">
// //         <thead>
// //           <tr
// //             class="text-center border-b border-gray-400 w-full text-[#7f7f7f] text-sm font-medium uppercase leading-[14px] tracking-wide"
// //           >
// //             <th class="text-left px-2 py-2">Product</th>
// //             <th class="px-2 py-2">price</th>
// //             <th class="px-2 py-2">Quantity</th>
// //             <th class="px-2 py-2">Subtotal</th>
// //             <th class="w-7 px-2 py-2"></th>
// //           </tr>
// //         </thead>
// //         <tbody>
// //           <tr class="text-center">
// //             <td class="px-2 py-2 text-left align-top">
// //               <img
// //                 src="https://iili.io/3FqLBsI.png"
// //                 alt="test"
// //                 class="w-[100px] mr-2 inline-block h-[100px]"
// //               /><span>Green Capsicum</span>
// //             </td>
// //             <td class="px-2 py-2">$14.00</td>
// //             <td
// //               class="p-2 mt-9 bg-white rounded-[170px] border border-[#a0a0a0] justify-around items-center flex"
// //             >
// //               <svg
// //                 width="14"
// //                 height="15"
// //                 class="cursor-pointer"
// //                 viewBox="0 0 14 15"
// //                 fill="none"
// //                 xmlns="http://www.w3.org/2000/svg"
// //               >
// //                 <path
// //                   d="M2.33398 7.5H11.6673"
// //                   stroke="#666666"
// //                   stroke-width="1.5"
// //                   stroke-linecap="round"
// //                   stroke-linejoin="round"
// //                 ></path></svg
// //               ><span
// //                 class="w-10 text-center text-[#191919] text-base font-normal leading-normal"
// //                 >5</span
// //               ><svg
// //                 class="cursor-pointer relative"
// //                 width="14"
// //                 height="15"
// //                 viewBox="0 0 14 15"
// //                 fill="none"
// //                 xmlns="http://www.w3.org/2000/svg"
// //               >
// //                 <path
// //                   d="M2.33398 7.49998H11.6673M7.00065 2.83331V12.1666V2.83331Z"
// //                   stroke="#1A1A1A"
// //                   stroke-width="1.5"
// //                   stroke-linecap="round"
// //                   stroke-linejoin="round"
// //                 ></path>
// //               </svg>
// //             </td>
// //             <td class="px-2 py-2">$70.00</td>
// //             <td class="px-2 py-2">
// //               <svg
// //                 width="24"
// //                 class="cursor-pointer"
// //                 height="25"
// //                 viewBox="0 0 24 25"
// //                 fill="none"
// //                 xmlns="http://www.w3.org/2000/svg"
// //               >
// //                 <path
// //                   d="M12 23.5C18.0748 23.5 23 18.5748 23 12.5C23 6.42525 18.0748 1.5 12 1.5C5.92525 1.5 1 6.42525 1 12.5C1 18.5748 5.92525 23.5 12 23.5Z"
// //                   stroke="#CCCCCC"
// //                   stroke-miterlimit="10"
// //                 ></path>
// //                 <path
// //                   d="M16 8.5L8 16.5"
// //                   stroke="#666666"
// //                   stroke-width="1.5"
// //                   stroke-linecap="round"
// //                   stroke-linejoin="round"
// //                 ></path>
// //                 <path
// //                   d="M16 16.5L8 8.5"
// //                   stroke="#666666"
// //                   stroke-width="1.5"
// //                   stroke-linecap="round"
// //                   stroke-linejoin="round"
// //                 ></path>
// //               </svg>
// //             </td>
// //           </tr>
// //           <tr class="text-center">
// //             <td class="px-2 py-2 text-left align-top">
// //               <img
// //                 src="https://iili.io/3FqLBsI.png"
// //                 alt="test"
// //                 class="w-[100px] mr-2 inline-block h-[100px]"
// //               /><span>Green Capsicum</span>
// //             </td>
// //             <td class="px-2 py-2">$14.00</td>
// //             <td
// //               class="p-2 mt-9 bg-white rounded-[170px] border border-[#a0a0a0] justify-around items-center flex"
// //             >
// //               <svg
// //                 width="14"
// //                 height="15"
// //                 class="cursor-pointer"
// //                 viewBox="0 0 14 15"
// //                 fill="none"
// //                 xmlns="http://www.w3.org/2000/svg"
// //               >
// //                 <path
// //                   d="M2.33398 7.5H11.6673"
// //                   stroke="#666666"
// //                   stroke-width="1.5"
// //                   stroke-linecap="round"
// //                   stroke-linejoin="round"
// //                 ></path></svg
// //               ><span
// //                 class="w-10 text-center text-[#191919] text-base font-normal leading-normal"
// //                 >5</span
// //               ><svg
// //                 class="cursor-pointer relative"
// //                 width="14"
// //                 height="15"
// //                 viewBox="0 0 14 15"
// //                 fill="none"
// //                 xmlns="http://www.w3.org/2000/svg"
// //               >
// //                 <path
// //                   d="M2.33398 7.49998H11.6673M7.00065 2.83331V12.1666V2.83331Z"
// //                   stroke="#1A1A1A"
// //                   stroke-width="1.5"
// //                   stroke-linecap="round"
// //                   stroke-linejoin="round"
// //                 ></path>
// //               </svg>
// //             </td>
// //             <td class="px-2 py-2">$70.00</td>
// //             <td class="px-2 py-2">
// //               <svg
// //                 width="24"
// //                 class="cursor-pointer"
// //                 height="25"
// //                 viewBox="0 0 24 25"
// //                 fill="none"
// //                 xmlns="http://www.w3.org/2000/svg"
// //               >
// //                 <path
// //                   d="M12 23.5C18.0748 23.5 23 18.5748 23 12.5C23 6.42525 18.0748 1.5 12 1.5C5.92525 1.5 1 6.42525 1 12.5C1 18.5748 5.92525 23.5 12 23.5Z"
// //                   stroke="#CCCCCC"
// //                   stroke-miterlimit="10"
// //                 ></path>
// //                 <path
// //                   d="M16 8.5L8 16.5"
// //                   stroke="#666666"
// //                   stroke-width="1.5"
// //                   stroke-linecap="round"
// //                   stroke-linejoin="round"
// //                 ></path>
// //                 <path
// //                   d="M16 16.5L8 8.5"
// //                   stroke="#666666"
// //                   stroke-width="1.5"
// //                   stroke-linecap="round"
// //                   stroke-linejoin="round"
// //                 ></path>
// //               </svg>
// //             </td>
// //           </tr>
// //           <tr class="text-center">
// //             <td class="px-2 py-2 text-left align-top">
// //               <img
// //                 src="https://iili.io/3FqLBsI.png"
// //                 alt="test"
// //                 class="w-[100px] mr-2 inline-block h-[100px]"
// //               /><span>Green Capsicum</span>
// //             </td>
// //             <td class="px-2 py-2">$14.00</td>
// //             <td
// //               class="p-2 mt-9 bg-white rounded-[170px] border border-[#a0a0a0] justify-around items-center flex"
// //             >
// //               <svg
// //                 width="14"
// //                 height="15"
// //                 class="cursor-pointer"
// //                 viewBox="0 0 14 15"
// //                 fill="none"
// //                 xmlns="http://www.w3.org/2000/svg"
// //               >
// //                 <path
// //                   d="M2.33398 7.5H11.6673"
// //                   stroke="#666666"
// //                   stroke-width="1.5"
// //                   stroke-linecap="round"
// //                   stroke-linejoin="round"
// //                 ></path></svg
// //               ><span
// //                 class="w-10 text-center text-[#191919] text-base font-normal leading-normal"
// //                 >5</span
// //               ><svg
// //                 class="cursor-pointer relative"
// //                 width="14"
// //                 height="15"
// //                 viewBox="0 0 14 15"
// //                 fill="none"
// //                 xmlns="http://www.w3.org/2000/svg"
// //               >
// //                 <path
// //                   d="M2.33398 7.49998H11.6673M7.00065 2.83331V12.1666V2.83331Z"
// //                   stroke="#1A1A1A"
// //                   stroke-width="1.5"
// //                   stroke-linecap="round"
// //                   stroke-linejoin="round"
// //                 ></path>
// //               </svg>
// //             </td>
// //             <td class="px-2 py-2">$70.00</td>
// //             <td class="px-2 py-2">
// //               <svg
// //                 width="24"
// //                 class="cursor-pointer"
// //                 height="25"
// //                 viewBox="0 0 24 25"
// //                 fill="none"
// //                 xmlns="http://www.w3.org/2000/svg"
// //               >
// //                 <path
// //                   d="M12 23.5C18.0748 23.5 23 18.5748 23 12.5C23 6.42525 18.0748 1.5 12 1.5C5.92525 1.5 1 6.42525 1 12.5C1 18.5748 5.92525 23.5 12 23.5Z"
// //                   stroke="#CCCCCC"
// //                   stroke-miterlimit="10"
// //                 ></path>
// //                 <path
// //                   d="M16 8.5L8 16.5"
// //                   stroke="#666666"
// //                   stroke-width="1.5"
// //                   stroke-linecap="round"
// //                   stroke-linejoin="round"
// //                 ></path>
// //                 <path
// //                   d="M16 16.5L8 8.5"
// //                   stroke="#666666"
// //                   stroke-width="1.5"
// //                   stroke-linecap="round"
// //                   stroke-linejoin="round"
// //                 ></path>
// //               </svg>
// //             </td>
// //           </tr>
// //         </tbody>
// //         <tfoot>
// //           <tr class="border-t border-gray-400">
// //             <td class="px-2 py-2" colspan="3">
// //               <button
// //                 class="px-8 cursor-pointer py-3.5 bg-[#f2f2f2] rounded-[43px] text-[#4c4c4c] text-sm font-semibold className leading-[16px]"
// //               >
// //                 Return to shop
// //               </button>
// //             </td>
// //             <td class="px-2 py-2" colspan="2">
// //               <button
// //                 class="px-8 py-3.5 cursor-pointer bg-[#f2f2f2] rounded-[43px] text-[#4c4c4c] text-sm font-semibold className leading-[16px]"
// //               >
// //                 Update Cart
// //               </button>
// //             </td>
// //           </tr>
// //         </tfoot>
// //       </table>
// //     </div>
// //     <div class="w-[424px] bg-white rounded-lg p-6">
// //       <h2 class="text-[#191919] mb-2 text-xl font-medium leading-[30px]">
// //         Cart Total
// //       </h2>
// //       <div class="w-[376px] py-3 justify-between items-center flex">
// //         <span class="text-[#4c4c4c] text-base font-normal leading-normal"
// //           >Total:</span
// //         ><span class="text-[#191919] text-base font-semibold leading-tight"
// //           >$84.00</span
// //         >
// //       </div>
// //       <div
// //         class="w-[376px] py-3 shadow-[0px_1px_0px_0px_rgba(229,229,229,1.00)] justify-between items-center flex"
// //       >
// //         <span class="text-[#4c4c4c] text-sm font-normal leading-[21px]"
// //           >Shipping:</span
// //         ><span class="text-[#191919] text-sm font-medium leading-[21px]"
// //           >Free</span
// //         >
// //       </div>
// //       <div
// //         class="w-[376px] py-3 shadow-[0px_1px_0px_0px_rgba(229,229,229,1.00)] justify-between items-center flex"
// //       >
// //         <span class="text-[#4c4c4c] text-sm font-normal leading-[21px]"
// //           >Subtotal:</span
// //         ><span class="text-[#191919] text-sm font-medium leading-[21px]"
// //           >$84.00</span
// //         >
// //       </div>
// //       <Link to='/check-out'>
// //          <button
// //         class="w-[376px] text-white mt-5 px-10 py-4 bg-[#00b206] rounded-[44px] gap-4 text-base font-semibold leading-tight cursor-pointer"
// //       >
// //         Proceed to checkout
// //       </button>
// //       </Link>
     
// //     </div>
// //   </div>
// //   <div
// //     class="mt-6 p-5 w-[800px] bg-white rounded-lg border border-[#e6e6e6] justify-start items-center gap-6 inline-flex"
// //   >
// //     <h3
// //       class="text-[#191919] w-1/4 text-xl font-medium className leading-[30px]"
// //     >
// //       Coupon Code
// //     </h3>
// //     <div class="w-full border border-[#e6e6e6]">
// //       <input
// //         placeholder="Enter code"
// //         type="text"
// //         class="w-2/3 px-6 py-3.5 outline-none bg-white rounded-[46px] text-[#999999] text-base font-normal leading-normal"
// //       /><button
// //         class="px-10 py-4 bg-[#333333] rounded-[43px] text-white text-base font-semibold leading-tight"
// //       >
// //         Apply Coupon
// //       </button>

// //     </div>
// //   </div>
// // </section>
// //     </div>
// //   )
// // }

// // export default ShoppingCart

// // ShoppingCart.jsx
// import React, { useState, useEffect } from 'react';
// import { ShoppingCart as ShoppingCartIcon, ArrowRight, PackageX } from 'lucide-react';
// import { Link } from 'react-router-dom'; // Assuming you use react-router-dom for navigation
// import CartItem from './CartItem'; // Import the sub-component

// export default function ShoppingCart() {
//   // --- Simulated Cart Data State ---
//   // In a real application, this would likely come from a global state management
//   // solution (e.g., React Context, Redux, Zustand) or fetched from an API.
//   const [cartItems, setCartItems] = useState([
//     { id: 'prod1', name: 'Peace Lily', quantity: 1, price: 22.00, imageUrl: 'https://i.pinimg.com/736x/2c/1f/c0/2c1fc011e77f054f56a2992815f8e332.jpg' },
//     { id: 'prod2', name: 'Snake Plant', quantity: 2, price: 18.00, imageUrl: 'https://i.pinimg.com/1200x/42/08/9a/42089a0f8af51ae4d21460efcda9bed6.jpg' },
//     { id: 'prod7', name: 'Garden Vase', quantity: 1, price: 18.00, imageUrl: 'https://i.pinimg.com/1200x/be/d2/73/bed273cff7d22c8539c1cac1e974bba3.jpg' },
//     { id: 'prod12', name: 'Sunflower Seeds', quantity: 5, price: 5.00, imageUrl: 'https://i.pinimg.com/1200x/1b/ac/d1/1bacd1e910f6bb162960519932262310.jpg' },
//   ]);

//   // --- Calculate Totals ---
//   const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
//   const shippingCost = subtotal > 0 ? 5.00 : 0; // Example: free shipping over a certain amount, or fixed
//   const total = subtotal + shippingCost;

//   // --- Handlers for Cart Actions ---
//   const handleUpdateQuantity = (id, newQuantity) => {
//     setCartItems(prevItems =>
//       prevItems.map(item =>
//         item.id === id ? { ...item, quantity: Math.max(1, newQuantity) } : item
//       )
//     );
//   };

//   const handleRemoveItem = (idToRemove) => {
//     setCartItems(prevItems => prevItems.filter(item => item.id !== idToRemove));
//   };

//   // Optional: Scroll to top on component mount
//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50 p-4 sm:p-6 lg:p-8 font-sans">
//       <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden">
//         <h1 className="text-3xl md:text-4xl font-extrabold text-center text-green-800 py-8 md:py-10 border-b border-gray-200">
//           Your Shopping Cart
//         </h1>

//         {cartItems.length === 0 ? (
//           // --- Empty Cart State ---
//           <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
//             <PackageX className="w-24 h-24 text-gray-400 mb-8" />
//             <h2 className="text-2xl font-bold text-gray-700 mb-3">Your cart is empty!</h2>
//             <p className="text-gray-500 mb-8 max-w-md">
//               Looks like you haven't added anything to your cart yet. Start exploring our beautiful plants and products!
//             </p>
//             <Link
//               to="/products" // Link to your products page
//               className="inline-flex items-center px-8 py-4 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition-colors duration-300 transform hover:scale-105"
//             >
//               Start Shopping <ArrowRight className="w-5 h-5 ml-2" />
//             </Link>
//           </div>
//         ) : (
//           // --- Cart Items and Summary ---
//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-6 md:p-8">
//             {/* Cart Items List */}
//             <div className="lg:col-span-2 bg-white p-4 sm:p-6 rounded-lg border border-gray-200 shadow-sm">
//               <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
//                 <ShoppingCartIcon className="w-6 h-6 mr-3 text-emerald-600" /> Items ({cartItems.length})
//               </h2>
//               <div className="space-y-6">
//                 {cartItems.map(item => (
//                   <CartItem
//                     key={item.id}
//                     item={item}
//                     onUpdateQuantity={handleUpdateQuantity}
//                     onRemoveItem={handleRemoveItem}
//                   />
//                 ))}
//               </div>
//             </div>

//             {/* Order Summary */}
//             <div className="lg:col-span-1 bg-white p-4 sm:p-6 rounded-lg border border-gray-200 shadow-sm flex flex-col justify-between">
//               <div>
//                 <h2 className="text-2xl font-bold text-gray-800 mb-6">Order Summary</h2>
//                 <div className="space-y-3 mb-6">
//                   <div className="flex justify-between text-gray-700 text-lg">
//                     <span>Subtotal:</span>
//                     <span>Rs. {subtotal.toFixed(2)}</span>
//                   </div>
//                   <div className="flex justify-between text-gray-700 text-lg">
//                     <span>Shipping:</span>
//                     <span>Rs. {shippingCost.toFixed(2)}</span>
//                   </div>
//                   <div className="flex justify-between font-bold text-2xl text-green-800 border-t-2 border-gray-200 pt-4 mt-4">
//                     <span>Total:</span>
//                     <span>Rs. {total.toFixed(2)}</span>
//                   </div>
//                 </div>
//               </div>

//               <Link
//                 to="/check-out" // Link to your checkout page
//                 className="inline-flex items-center justify-center w-full px-8 py-4 bg-green-600 text-white font-bold rounded-lg shadow-md hover:bg-green-700 transition-colors duration-300 transform hover:scale-105 text-lg"
//               >
//                 Proceed to Checkout <ArrowRight className="w-5 h-5 ml-2" />
//               </Link>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }


// import React, { useEffect, useContext } from 'react'; // Import useContext
// import { ShoppingCart as ShoppingCartIcon, ArrowRight, PackageX } from 'lucide-react';
// import { Link, useNavigate } from 'react-router-dom'; // Import Link and useNavigate for navigation
// import CartItem from '../components/CartItem'; // Adjust path if necessary

// // Import your CartContext
// import { CartContext } from '../context/CartContext'; // Adjust path if necessary

// export default function ShoppingCart() {
//   // Consume the CartContext
//   const {
//     cartItems,        // The array of items currently in the cart
//     cartTotal,        // The calculated subtotal of items in the cart (from context)
//     totalItemsInCart, // Total quantity of all items (e.g., 2 shirts + 3 pants = 5 total items)
//     decreaseQuantity, // Function to decrease an item's quantity
//     addToCart,        // Function to increase an item's quantity (by adding 1)
//     removeFromCart,   // Function to remove an item completely
//     placeOrder        // Function to place the order and clear the cart
//   } = useContext(CartContext);

//   const navigate = useNavigate(); // For navigating after placing an order

//   // --- Calculate Totals using context values ---
//   // cartTotal from context is already the subtotal
//   const subtotal = parseFloat(cartTotal); // Ensure it's a number for calculations
//   const shippingCost = subtotal > 0 ? 5.00 : 0; // Example: free shipping over a certain amount, or fixed
//   const total = subtotal + shippingCost;

//   // --- Handlers for Cart Actions ---
//   // These will now directly call the context functions
//   const handleIncreaseQuantity = (item) => {
//     addToCart(item, 1); // Add 1 more of the existing item
//   };

//   const handleDecreaseQuantity = (id) => {
//     decreaseQuantity(id); // Decrease quantity of the item
//   };

//   const handleRemoveItem = (idToRemove) => {
//     removeFromCart(idToRemove); // Remove item completely
//   };

//   const handleProceedToCheckout = () => {
//     placeOrder(); // Call the global placeOrder function
//     navigate('/order-history'); // Navigate to order history after placing order
//   };

//   // Optional: Scroll to top on component mount
//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50 p-4 sm:p-6 lg:p-8 font-sans">
//       <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden">
//         <h1 className="text-3xl md:text-4xl font-extrabold text-center text-green-800 py-8 md:py-10 border-b border-gray-200">
//           Your Shopping Cart
//         </h1>

//         {cartItems.length === 0 ? (
//           // --- Empty Cart State ---
//           <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
//             <PackageX className="w-24 h-24 text-gray-400 mb-8" />
//             <h2 className="text-2xl font-bold text-gray-700 mb-3">Your cart is empty!</h2>
//             <p className="text-gray-500 mb-8 max-w-md">
//               Looks like you haven't added anything to your cart yet. Start exploring our beautiful plants and products!
//             </p>
//             <Link
//               to="/products" // Link to your products page
//               className="inline-flex items-center px-8 py-4 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition-colors duration-300 transform hover:scale-105"
//             >
//               Start Shopping <ArrowRight className="w-5 h-5 ml-2" />
//             </Link>
//           </div>
//         ) : (
//           // --- Cart Items and Summary ---
//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-6 md:p-8">
//             {/* Cart Items List */}
//             <div className="lg:col-span-2 bg-white p-4 sm:p-6 rounded-lg border border-gray-200 shadow-sm">
//               <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
//                 <ShoppingCartIcon className="w-6 h-6 mr-3 text-emerald-600" /> Items ({totalItemsInCart}) {/* Display total quantity */}
//               </h2>
//               <div className="space-y-6">
//                 {cartItems.map(item => (
//                   <CartItem
//                     key={item.id}
//                     item={item}
//                     // Pass context functions directly
//                     onIncreaseQuantity={() => handleIncreaseQuantity(item)} // Pass the whole item for addToCart
//                     onDecreaseQuantity={() => handleDecreaseQuantity(item.id)}
//                     onRemoveItem={() => handleRemoveItem(item.id)}
//                   />
//                 ))}
//               </div>
//             </div>

//             {/* Order Summary */}
//             <div className="lg:col-span-1 bg-white p-4 sm:p-6 rounded-lg border border-gray-200 shadow-sm flex flex-col justify-between">
//               <div>
//                 <h2 className="text-2xl font-bold text-gray-800 mb-6">Order Summary</h2>
//                 <div className="space-y-3 mb-6">
//                   <div className="flex justify-between text-gray-700 text-lg">
//                     <span>Subtotal:</span>
//                     <span>Rs. {subtotal.toFixed(2)}</span>
//                   </div>
//                   <div className="flex justify-between text-gray-700 text-lg">
//                     <span>Shipping:</span>
//                     <span>Rs. {shippingCost.toFixed(2)}</span>
//                   </div>
//                   <div className="flex justify-between font-bold text-2xl text-green-800 border-t-2 border-gray-200 pt-4 mt-4">
//                     <span>Total:</span>
//                     <span>Rs. {total.toFixed(2)}</span>
//                   </div>
//                 </div>
//               </div>

//               <button
//                 onClick={handleProceedToCheckout} // Call the checkout handler
//                 className="inline-flex items-center justify-center w-full px-8 py-4 bg-green-600 text-white font-bold rounded-lg shadow-md hover:bg-green-700 transition-colors duration-300 transform hover:scale-105 text-lg"
//               >
//                 Proceed to Checkout <ArrowRight className="w-5 h-5 ml-2" />
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useContext } from 'react';
import { ShoppingCart as ShoppingCartIcon, ArrowRight, PackageX } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import CartItem from '../components/CartItem';

import { CartContext } from '../context/CartContext'; // Adjust path if necessary

export default function ShoppingCart() {
  const {
    cartItems,
    cartTotal,
    totalItemsInCart,
    decreaseQuantity,
    addToCart,
    removeFromCart,
    // placeOrder // We will NOT call placeOrder directly from here
  } = useContext(CartContext);

  const navigate = useNavigate();

  const subtotal = parseFloat(cartTotal);
  // Example shipping cost calculation, consistent with Checkout page for now
  // Consider moving shippingCost calculation logic to CartContext if it's dynamic based on cart contents
  const shippingCost = 150.00; // Keep consistent with Checkout component for now
  const total = subtotal + shippingCost;

  const handleIncreaseQuantity = (item) => {
    addToCart(item, 1);
  };

  const handleDecreaseQuantity = (id) => {
    decreaseQuantity(id);
  };

  const handleRemoveItem = (idToRemove) => {
    removeFromCart(idToRemove);
  };

  // --- FIX: Corrected handleProceedToCheckout function ---
  const handleProceedToCheckout = () => {
    if (cartItems.length === 0) {
      // Optional: Add a toast notification if the cart is empty
      // toast.error("Your cart is empty. Add items before checking out!");
      return; // Do nothing if cart is empty
    }
    navigate('/check-out'); // Navigate to the Checkout page
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50 p-4 sm:p-6 lg:p-8 font-sans">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden">
        <h1 className="text-3xl md:text-4xl font-extrabold text-center text-green-800 py-8 md:py-10 border-b border-gray-200">
          Your Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
            <PackageX className="w-24 h-24 text-gray-400 mb-8" />
            <h2 className="text-2xl font-bold text-gray-700 mb-3">Your cart is empty!</h2>
            <p className="text-gray-500 mb-8 max-w-md">
              Looks like you haven't added anything to your cart yet. Start exploring our beautiful plants and products!
            </p>
            <Link
              to="/products"
              className="inline-flex items-center px-8 py-4 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition-colors duration-300 transform hover:scale-105"
            >
              Start Shopping <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-6 md:p-8">
            <div className="lg:col-span-2 bg-white p-4 sm:p-6 rounded-lg border border-gray-200 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <ShoppingCartIcon className="w-6 h-6 mr-3 text-emerald-600" /> Items ({totalItemsInCart})
              </h2>
              <div className="space-y-6">
                {cartItems.map(item => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onIncreaseQuantity={() => handleIncreaseQuantity(item)}
                    onDecreaseQuantity={() => handleDecreaseQuantity(item.id)}
                    onRemoveItem={() => handleRemoveItem(item.id)}
                  />
                ))}
              </div>
            </div>

            <div className="lg:col-span-1 bg-white p-4 sm:p-6 rounded-lg border border-gray-200 shadow-sm flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Order Summary</h2>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-700 text-lg">
                    <span>Subtotal:</span>
                    <span>Rs. {subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-700 text-lg">
                    <span>Shipping:</span>
                    <span>Rs. {shippingCost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-2xl text-green-800 border-t-2 border-gray-200 pt-4 mt-4">
                    <span>Total:</span>
                    <span>Rs. {total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleProceedToCheckout}
                // Disable if cart is empty, for better UX
                disabled={cartItems.length === 0}
                className={`inline-flex items-center justify-center w-full px-8 py-4 font-bold rounded-lg shadow-md transition-colors duration-300 transform text-lg cursor-pointer
                ${cartItems.length === 0
                  ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                  : 'bg-green-600 text-white hover:bg-green-700 hover:scale-105'
                }`}
              >
                Proceed to Checkout <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}