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