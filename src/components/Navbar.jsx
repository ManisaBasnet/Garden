// "use client"

// import { useState } from "react"
// import { Menu, X, Leaf, ShoppingCart, User, UserPlus, Heart, History } from "lucide-react"
// import { Link } from "react-router-dom"

// export default function Navbar() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false)

//   const toggleMenu = () => {
//     setIsMenuOpen(!isMenuOpen)
//   }

//   const navItems = [
//     { name: "Home", href: "/" },
//     { name: "Products", href: "/products" },
//     { name: "About Us", href: "/about-us" },
//     { name: "Blog", href: "/blogs" },
//     { name: "Contact", href: "/about-us" },
//   ]

//   return (

//     <nav className="bg-white pt-4 shadow-lg sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo */}
//           <div className="flex items-center space-x-2">
//             <div className="flex items-center justify-center w-10 h-10 bg-green-600 rounded-full">
//               <Leaf className="w-6 h-6 text-white" />
//             </div>
//             <span className="text-2xl font-bold text-green-800">Nursery</span>
//           </div>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center space-x-8">
//             <div className="flex items-baseline space-x-6">
//               {navItems.map((item) => (
//                 <Link
//                   key={item.name}
//                   to={item.href}
//                   className="text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 hover:bg-green-50"
//                 >
//                   {item.name}
//                 </Link>
//               ))}
//             </div>

//              <div className="relative group">
//               <Link to='/wishlist'>
//                   <button className="p-3 rounded-2xl border-none bg-gray-100 hover:bg-emerald-100 transition-colors duration-300 cursor-pointer">
//                 <Heart className="w-6 h-6 text-gray-600 group-hover:text-emerald-600 fill-red-500 " />
//                   {/* Notification Bubble for static '1' */}
//                 <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center transform translate-x-1/2 -translate-y-1/2">
//                   1
//                 </span>
//               </button>
//               {/* {wishlist.length > 0 && (
//                 <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
//                   {wishlist.length}
//                 </span> */}
//               {/* )} */}
//               </Link>
              
//             </div>

            

//             {/* Shopping Cart and Auth Buttons */}
//             <div className="flex items-center space-x-4">
//               {/* Shopping Cart */}
//               {/* <button className="relative p-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors duration-200">
//                 <ShoppingCart className="w-6 h-6" />
//                 <span className="absolute -top-1 -right-1 bg-green-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
//                   3
//                 </span>
//               </button> */}


//               <div className="relative group ">
//                 <Link to='/shopping-cart'>
//                     <button className="p-3 relative rounded-2xl bg-gray-100 hover:bg-emerald-100 transition-colors duration-300">
//                     <ShoppingCart className="w-6 h-6 text-gray-600 group-hover:text-emerald-600 cursor-pointer" />
//                     <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center transform translate-x-1/2 -translate-y-1/2">
//                   1
//                 </span>
//                 </button>
//                 </Link>

            
//               {/* {cart.length > 0 && (
//                 <span className="absolute -top-2 -right-2 bg-emerald-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
//                   {cart.length}
//                 </span>
//               )} */}

//               {/* Order History */}
//               <Link to='/order-history'>
//                 <button className="p-3 ml-6 rounded-2xl bg-gray-100 hover:bg-emerald-100 transition-colors duration-300">
//                   <History className="w-6 h-6 relative text-gray-600 group-hover:text-emerald-600 cursor-pointer" />
//                   <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center transform translate-x-1/2 -translate-y-1/2">
//                   1
//                 </span>
//                 </button>
//               </Link>
//             </div>
 


//               {/* Login Button */}
//               <Link to='/login'>
//                  <button className="flex items-center space-x-1 px-4 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors duration-200 cursor-pointer">
//                 <User className="w-4 h-4" />
//                 <span className="text-sm font-medium">Login</span>
//               </button>
//               </Link>
             

//               {/* Register Button */}
//               <Link to='/register'>
//                  <button className="flex items-center space-x-1 px-4 py-2 bg-green-600 text-white hover:bg-green-700 rounded-md transition-colors duration-200 cursor-pointer">
//                 <UserPlus className="w-4 h-4" />
//                 <span className="text-sm font-medium">Register</span>
//               </button>
//               </Link>
             
//             </div>
//           </div>

//           {/* Mobile menu button */}
//           <div className="md:hidden">
//             <button
//               onClick={toggleMenu}
//               className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-green-600 hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-green-500"
//               aria-expanded="false"
//             >
//               <span className="sr-only">Open main menu</span>
//               {isMenuOpen ? (
//                 <X className="block h-6 w-6" aria-hidden="true" />
//               ) : (
//                 <Menu className="block h-6 w-6" aria-hidden="true" />
//               )}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Navigation Menu */}
//       <div className={`md:hidden ${isMenuOpen ? "block" : "hidden"}`}>
//         <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200">
//           {navItems.map((item) => (
//             <Link
//               key={item.name}
//               to={item.href}
//               className="text-gray-700 hover:text-green-600 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 hover:bg-green-50"
//               onClick={() => setIsMenuOpen(false)}
//             >
//               {item.name}
//             </Link>
//           ))}

//           {/* Mobile Cart and Auth */}
//           <div className="border-t border-gray-200 pt-3 mt-3">
//             <Link 
//               to='/wishlist'
//               onClick={()=> setIsMenuOpen(false)}
//             >
//                   <button className="flex items-center space-x-2 w-full text-left px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors duration-200">
//                 <Heart className="w-5 h-5 text-red-500 fill-red-500" />
//                  <span>Shopping Cart (3)</span>
//               </button>
//               {/* {wishlist.length > 0 && (
//                 <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
//                   {wishlist.length}
//                 </span> */}
//               {/* )} */}
             
//               </Link>

//             <Link 
//               to='/shopping-cart'
//               onClick={() => setIsMenuOpen(false)}
//             >
//                 <button className="flex items-center space-x-2 w-full text-left px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors duration-200">
//               <ShoppingCart className="w-5 h-5" />
//               <span>Shopping Cart (3)</span>
//             </button>
//             </Link>
            

//             {/* Order History */}
//             <Link 
//               to='/order-history'
//               onClick={() => setIsMenuOpen(false)}
//             >
//               <button className="flex items-center space-x-2 w-full text-left px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors duration-200">
//                 <History className="w-5 h-5" />
//                 <span>Order History (3)</span>
//               </button>
//             </Link>

//           {/* login form */}
//             <Link 
//               to='/login'
//               onClick={() => setIsMenuOpen(false)}
//             >
//               <button className="flex items-center space-x-2 w-full text-left px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors duration-200">
//               <User className="w-5 h-5" />
//               <span>Login</span>
//             </button>
//             </Link>
//             {/* register form */}
//             <Link 
//               to='/register'
//               onClick={()=> setIsMenuOpen(false)}
//             >
//                <button className="flex items-center space-x-2 w-full text-left px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors duration-200">
//               <UserPlus className="w-5 h-5" />
//               <span>Register</span>
//             </button>
//             </Link>
           
//           </div>
//         </div>
//       </div>
//     </nav>
//   )
// }


"use client"

import { useState, useContext } from "react" // Import useContext
import { Menu, X, Leaf, ShoppingCart, User, UserPlus, Heart, History } from "lucide-react"
import { Link } from "react-router-dom"

// Import your CartContext
import { CartContext } from '../context/CartContext'; // Adjust path if necessary

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Consume the CartContext
  const { wishlist, totalItemsInCart, orderHistory } = useContext(CartContext);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "About Us", href: "/about-us" },
    { name: "Blog", href: "/blogs" },
    { name: "Contact", href: "/contact-us" }, // Changed from /about-us, assuming a dedicated contact page
  ]

  return (
    <nav className="bg-white pt-4 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="flex items-center justify-center w-10 h-10 bg-green-600 rounded-full">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-green-800">Nursery</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-baseline space-x-6">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className="text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 hover:bg-green-50"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Icon Buttons (Wishlist, Cart, Order History) */}
            <div className="flex items-center space-x-4"> {/* Adjusted spacing for icon group */}
              {/* Wishlist Icon */}
              <div className="relative group">
                <Link to='/wishlist'>
                  <button className="p-3 rounded-2xl border-none bg-gray-100 hover:bg-emerald-100 transition-colors duration-300 cursor-pointer">
                    {/* Fill heart if wishlist has items */}
                    <Heart className={`w-6 h-6 text-gray-600 group-hover:text-emerald-600 ${wishlist.length > 0 ? 'fill-red-500' : ''}`} />
                    {/* Notification Bubble for Wishlist */}
                    {wishlist.length > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center transform translate-x-1/2 -translate-y-1/2">
                        {wishlist.length}
                      </span>
                    )}
                  </button>
                </Link>
              </div>

              {/* Shopping Cart Icon */}
              <div className="relative group">
                <Link to='/shopping-cart'>
                  <button className="p-3 relative rounded-2xl bg-gray-100 hover:bg-emerald-100 transition-colors duration-300">
                    <ShoppingCart className="w-6 h-6 text-gray-600 group-hover:text-emerald-600 cursor-pointer" />
                    {/* Notification Bubble for Shopping Cart */}
                    {totalItemsInCart > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center transform translate-x-1/2 -translate-y-1/2">
                        {totalItemsInCart}
                      </span>
                    )}
                  </button>
                </Link>
              </div>

              {/* Order History Icon */}
              <div className="relative group">
                <Link to='/order-history'>
                  <button className="p-3 rounded-2xl bg-gray-100 hover:bg-emerald-100 transition-colors duration-300">
                    <History className="w-6 h-6 relative text-gray-600 group-hover:text-emerald-600 cursor-pointer" />
                    {/* Notification Bubble for Order History */}
                    {orderHistory.length > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center transform translate-x-1/2 -translate-y-1/2">
                        {orderHistory.length}
                      </span>
                    )}
                  </button>
                </Link>
              </div>
            </div> {/* End of Icon Buttons group */}

            {/* Auth Buttons */}
            <div className="flex items-center space-x-2 ml-4"> {/* Added margin to separate from icons */}
              {/* Login Button */}
              <Link to='/login'>
                <button className="flex items-center space-x-1 px-4 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors duration-200 cursor-pointer">
                  <User className="w-4 h-4" />
                  <span className="text-sm font-medium">Login</span>
                </button>
              </Link>

              {/* Register Button */}
              <Link to='/register'>
                <button className="flex items-center space-x-1 px-4 py-2 bg-green-600 text-white hover:bg-green-700 rounded-md transition-colors duration-200 cursor-pointer">
                  <UserPlus className="w-4 h-4" />
                  <span className="text-sm font-medium">Register</span>
                </button>
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-3"> {/* Added flex and space for mobile icons */}
             {/* Mobile Cart Icon for outside menu */}
             <Link to='/shopping-cart' className="relative">
                <ShoppingCart className="w-6 h-6 text-gray-700 hover:text-green-600" />
                {totalItemsInCart > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center transform translate-x-1/2 -translate-y-1/2">
                    {totalItemsInCart}
                  </span>
                )}
              </Link>
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-green-600 hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-green-500"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div className={`md:hidden ${isMenuOpen ? "block" : "hidden"}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className="text-gray-700 hover:text-green-600 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 hover:bg-green-50"
              onClick={() => setIsMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}

          {/* Mobile Cart, Wishlist, Order History & Auth inside menu */}
          <div className="border-t border-gray-200 pt-3 mt-3 space-y-1">
            {/* Mobile Wishlist */}
            <Link
              to='/wishlist'
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center space-x-2 w-full text-left px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors duration-200 relative"
            >
              <Heart className={`w-5 h-5 text-red-500 ${wishlist.length > 0 ? 'fill-red-500' : ''}`} />
              <span>Wishlist</span>
              {wishlist.length > 0 && (
                <span className="ml-auto bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Mobile Shopping Cart */}
            <Link
              to='/shopping-cart'
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center space-x-2 w-full text-left px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors duration-200 relative"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>Shopping Cart</span>
              {totalItemsInCart > 0 && (
                <span className="ml-auto bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItemsInCart}
                </span>
              )}
            </Link>

            {/* Mobile Order History */}
            <Link
              to='/order-history'
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center space-x-2 w-full text-left px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors duration-200 relative"
            >
              <History className="w-5 h-5" />
              <span>Order History</span>
              {orderHistory.length > 0 && (
                <span className="ml-auto bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {orderHistory.length}
                </span>
              )}
            </Link>

            {/* Login Link */}
            <Link
              to='/login'
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center space-x-2 w-full text-left px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors duration-200"
            >
              <User className="w-5 h-5" />
              <span>Login</span>
            </Link>

            {/* Register Link */}
            <Link
              to='/register'
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center space-x-2 w-full text-left px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors duration-200"
            >
              <UserPlus className="w-5 h-5" />
              <span>Register</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}