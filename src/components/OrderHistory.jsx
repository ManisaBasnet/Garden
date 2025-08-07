


import React, { useEffect, useContext } from 'react'; // Import useContext
import { History, Package, Clock, CheckCircle, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import OrderItem from '../components/OrderItem'; // Adjust path if necessary

// Import your CartContext
import { CartContext } from '../context/CartContext'; // Adjust path if necessary

export default function OrderHistory() {
  // Consume the CartContext to get the orderHistory
  const { orderHistory } = useContext(CartContext);

  // Optional: Scroll to top on component mount (still useful)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Since orderHistory comes directly from context, we don't need
  // local loading/error states for fetching it here.
  // Any initial data loading would be handled by CartProvider.

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 font-sans">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-green-800 mb-8 md:mb-12">
        Your Order History
      </h2>

      {orderHistory.length > 0 ? (
        <div className="grid grid-cols-1 gap-6">
          {/* Map over the orderHistory from CartContext */}
          {orderHistory.map((order) => (
            <OrderItem key={order.id} order={order} />
          ))}
        </div>
      ) : (
        // --- Empty Order History State ---
        <div className="flex flex-col items-center justify-center py-16 px-4 bg-gray-50 rounded-lg shadow-inner">
          <History className="w-16 h-16 text-gray-400 mb-6" />
          <p className="text-xl text-gray-600 font-semibold mb-3">
            No orders found.
          </p>
          <p className="text-gray-500 text-center max-w-md">
            It looks like you haven't placed any orders yet. Start exploring our products!
          </p>
          <Link // Using Link for internal navigation
            to="/products"
            className="mt-6 px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition-colors duration-300"
          >
            Explore Products
          </Link>
        </div>
      )}
    </div>
  );
}