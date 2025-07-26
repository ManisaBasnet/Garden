import React, { useState } from 'react'
import Wishlist from '../components/WishList';

const WishlistPage = () => {

      // Example initial wishlist items
  const [wishlist, setWishlist] = useState([
    { id: '1', name: 'Peace Lily', price: 1200, imageUrl: 'https://images.unsplash.com/photo-1594738520037-88f1ac55543d?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { id: '2', name: 'Snake Plant', price: 950, imageUrl: 'https://images.unsplash.com/photo-1616782299775-812030f2ee85?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { id: '3', name: 'Monstera Deliciosa', price: 2500, imageUrl: 'https://images.unsplash.com/photo-1620023023075-87d853e5b321?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { id: '4', name: 'Fiddle Leaf Fig', price: 3200, imageUrl: 'https://images.unsplash.com/photo-1590409074747-062e49c719e7?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { id: '5', name: 'ZZ Plant', price: 1500, imageUrl: 'https://images.unsplash.com/photo-1627993077651-60a66d03fbf5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  ]);


  const handleRemoveFromWishlist = (idToRemove) => {
    setWishlist((prevWishlist) =>
      prevWishlist.filter((item) => item.id !== idToRemove)
    );
  };



  return (
     <div className="min-h-screen bg-gray-100 font-sans">
      {/* You would typically have your Navbar here */}
      {/* <Navbar /> */}
      <Wishlist
        wishlistItems={wishlist}
        onRemoveFromWishlist={handleRemoveFromWishlist}
      />
    </div>
  )
}

export default WishlistPage
