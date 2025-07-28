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
//       <div className={md:hidden ${isMenuOpen ? "block" : "hidden"}}>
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


"use client";

import { useState, useContext } from "react";
import {
  Menu,
  X,
  Leaf,
  ShoppingCart,
  User,
  UserPlus,
  Heart,
  History,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { CartContext } from "../context/CartContext"; // Adjust the path if needed

export default function Navbar() {

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { wishlist, totalItemsInCart, orderHistory } = useContext(CartContext);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "About Us", href: "/about-us" },
    { name: "Blog", href: "/blogs" },
    { name: "Contact", href: "/contact-us" },
  ];

  const navLinkStyle = ({ isActive }) =>
    `cursor-pointer font-medium transition px-2 py-1 ${
      isActive ? "text-red-500 font-semibold  " : "text-black hover:text-green-600"
    }`;

  const mobileNavLinkStyle = ({ isActive }) =>
    `flex items-center space-x-2 w-full px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors duration-200 relative ${
      isActive ? "text-red-500 font-semibold" : "text-green-800"
    }`;

  return (
    <nav className="bg-white pt-4 shadow-lg sticky top-0 z-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex justify-between items-center h-16">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <div className="flex items-center justify-center w-10 h-10 bg-green-600 rounded-full">
          <Leaf className="w-6 h-6 text-white" />
        </div>
        <Link to="/" className="text-2xl font-bold text-green-800"> Little Nursery</Link>
      </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-baseline space-x-6">
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  // className="text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 hover:bg-green-50"
                  className={navLinkStyle}
                >
                  {item.name}
                </NavLink>
              ))}
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-4">
              {/* Wishlist */}
              <div className="relative group">
                <NavLink 
                  to="/wishlist"
                  className={navLinkStyle}  
                >
                  <button className="p-3 rounded-2xl border-none bg-gray-100 hover:bg-red-100 transition-colors duration-300 cursor-pointer">
                    <Heart
                      className={`w-6 h-6 text-gray-600 group-hover:text-red-600 ${
                        wishlist.length > 0 ? "fill-red-500" : ""
                      }`}
                    />
                    {wishlist.length > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center transform translate-x-1/2 -translate-y-1/2">
                        {wishlist.length}
                      </span>
                    )}
                  </button>
                </NavLink>
              </div>

              {/* Shopping Cart */}
              <div className="relative group">
                <Link to="/shopping-cart">
                  <button className="p-3 relative rounded-2xl bg-gray-100 hover:bg-emerald-100 transition-colors duration-300">
                    <ShoppingCart className="w-6 h-6 text-gray-600 group-hover:text-emerald-600 cursor-pointer" />
                    {totalItemsInCart > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center transform translate-x-1/2 -translate-y-1/2">
                        {totalItemsInCart}
                      </span>
                    )}
                  </button>
                </Link>
              </div>

          

              {/* Order History */}
              <div className="relative group">
                <NavLink className={navLinkStyle} to="/order-history">
                  <button className="p-3 rounded-2xl flex justify-center items-center bg-gray-100 hover:bg-emerald-100 transition-colors duration-300">
                    <History className="w-6 h-6 relative text-gray-600 group-hover:text-emerald-600 cursor-pointer" />
                    {orderHistory.length > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center transform translate-x-1/2 -translate-y-1/2">
                        {orderHistory.length}
                      </span>
                    )}
                  </button>
                </NavLink>
              </div>
            </div>

            {/* Auth Buttons */}
            <div className="flex items-center space-x-2 ml-4">
                <button className="flex items-center space-x-1 px-4 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors duration-200 cursor-pointer">
                  <User className="w-4 h-4" />
              <NavLink to="/login" className={navLinkStyle}>
                  <span className="text-sm font-medium">Login</span>
              </NavLink>
                </button>

                <button className="flex items-center space-x-1 px-4 py-2 bg-green-600 text-white hover:bg-green-700 rounded-md transition-colors duration-200 cursor-pointer">
                  <UserPlus className="w-4 h-4" />
                  <NavLink to="/register" className={navLinkStyle}>
                      <span className="text-sm font-medium">Register</span>
                  </NavLink>
                </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-3">
            {/* Quick access mobile cart icon */}
            <NavLink to="/shopping-cart"  className={mobileNavLinkStyle}>
              <ShoppingCart className="w-6 h-6 text-gray-700 hover:text-green-600" />
              {totalItemsInCart > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center transform translate-x-1/2 -translate-y-1/2">
                  {totalItemsInCart}
                </span>
              )}
            </NavLink>

            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-green-600 hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-green-500"
            >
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
            <NavLink
              key={item.name}
              to={item.href}
              onClick={() => setIsMenuOpen(false)}
              // className="text-gray-700 hover:text-green-600 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 hover:bg-green-50"
              className={mobileNavLinkStyle}
            >
              {item.name}
            </NavLink>
          ))}

          <div className="border-t border-gray-200 pt-3 mt-3 space-y-1">
            {/* Mobile Wishlist */}
            <NavLink
              to="/wishlist"
              onClick={() => setIsMenuOpen(false)}
              // className="flex items-center space-x-2 w-full px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors duration-200 relative"
              className={mobileNavLinkStyle}
            >
              <Heart
                className={`w-5 h-5 text-red-500 ${
                  wishlist.length > 0 ? "fill-red-500" : ""
                }`}
              />
              <span>Wishlist</span>
              {wishlist.length > 0 && (
                <span className="ml-auto bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </NavLink>

            {/* Mobile Cart */}
            <NavLink
              to="/shopping-cart"
              onClick={() => setIsMenuOpen(false)}
              // className="flex items-center space-x-2 w-full px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors duration-200 relative"
              className={mobileNavLinkStyle}
            >
              <ShoppingCart className="w-5 h-5" />
              <span>Shopping Cart</span>
              {totalItemsInCart > 0 && (
                <span className="ml-auto bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItemsInCart}
                </span>
              )}
            </NavLink>

            {/* Mobile Order History */}
            <NavLink
              to="/order-history"
              onClick={() => setIsMenuOpen(false)}
              // className="flex items-center space-x-2 w-full px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors duration-200 relative"
              className={mobileNavLinkStyle}
            >
              <History className="w-5 h-5" />
              <span>Order History</span>
              {orderHistory.length > 0 && (
                <span className="ml-auto bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {orderHistory.length}
                </span>
              )}
            </NavLink>

            {/* Mobile Login */}
            <NavLink
              to="/login"
              onClick={() => setIsMenuOpen(false)}
              // className="flex items-center space-x-2 w-full px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors duration-200"
              className={mobileNavLinkStyle}
            >
              <User className="w-5 h-5" />
              <span>Login</span>
            </NavLink>

            {/* Mobile Register */}
            <NavLink
              to="/register"
              onClick={() => setIsMenuOpen(false)}
              // className="flex items-center space-x-2 w-full px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors duration-200"
              className={mobileNavLinkStyle}
            >
              <UserPlus className="w-5 h-5" />
              <span>Register</span>
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}


