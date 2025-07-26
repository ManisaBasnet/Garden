"use client"

import { useState } from "react"
import { Menu, X, Leaf, ShoppingCart, User, UserPlus } from "lucide-react"
import { Link } from "react-router-dom"

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about-us" },
    { name: "Products", href: "/products" },
    { name: "Blog", href: "/blogs" },
    { name: "Contact", href: "/about-us" },
  ]

  return (

    <nav className="bg-white shadow-lg sticky top-0 z-50">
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
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 hover:bg-green-50"
                >
                  {item.name}
                </a>
              ))}
            </div>

            {/* Shopping Cart and Auth Buttons */}
            <div className="flex items-center space-x-4">
              {/* Shopping Cart */}
              <button className="relative p-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors duration-200">
                <ShoppingCart className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 bg-green-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  3
                </span>
              </button>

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
          <div className="md:hidden">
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
            <a
              key={item.name}
              href={item.href}
              className="text-gray-700 hover:text-green-600 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 hover:bg-green-50"
              onClick={() => setIsMenuOpen(false)}
            >
              {item.name}
            </a>
          ))}

          {/* Mobile Cart and Auth */}
          <div className="border-t border-gray-200 pt-3 mt-3">
            <button className="flex items-center space-x-2 w-full text-left px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors duration-200">
              <ShoppingCart className="w-5 h-5" />
              <span>Shopping Cart (3)</span>
            </button>

            <button className="flex items-center space-x-2 w-full text-left px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors duration-200">
              <User className="w-5 h-5" />
              <span>Login</span>
            </button>

            <button className="flex items-center space-x-2 w-full text-left px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors duration-200">
              <UserPlus className="w-5 h-5" />
              <span>Register</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
