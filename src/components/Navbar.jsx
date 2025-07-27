

import { useState } from "react"
import { Menu, X, Leaf, ShoppingCart, User, UserPlus, Search } from "lucide-react"

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Products", href: "#products" },
    { name: "Blog", href: "#blog" },
    { name: "Contact", href: "#contact" },
  ]

  const handleSearch = (e) => {
    e.preventDefault()
    console.log("Search:", searchQuery)
    // Handle the actual search logic here
  }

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
          <div className="hidden md:flex items-center space-x-6">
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

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="px-4 py-2 pl-10 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
              />
              <Search className="absolute left-2 top-2.5 w-4 h-4 text-gray-500" />
            </form>

            {/* Shopping Cart and Auth Buttons */}
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors duration-200">
                <ShoppingCart className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 bg-green-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  3
                </span>
              </button>

              <button className="flex items-center space-x-1 px-4 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors duration-200">
                <User className="w-4 h-4" />
                <span className="text-sm font-medium">Login</span>
              </button>

              <button className="flex items-center space-x-1 px-4 py-2 bg-green-600 text-white hover:bg-green-700 rounded-md transition-colors duration-200">
                <UserPlus className="w-4 h-4" />
                <span className="text-sm font-medium">Register</span>
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-green-600 hover:bg-green-50"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div className={`md:hidden ${isMenuOpen ? "block" : "hidden"}`}>
        <div className="px-4 pt-4 pb-6 space-y-3 bg-white border-t border-gray-200">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="block text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-base font-medium hover:bg-green-50"
              onClick={() => setIsMenuOpen(false)}
            >
              {item.name}
            </a>
          ))}

          {/* Search in Mobile */}
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 pl-10 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
            />
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
          </form>

          {/* Cart & Auth for Mobile */}
          <div className="pt-4 border-t border-gray-200 space-y-2">
            <button className="flex items-center space-x-2 w-full px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md">
              <ShoppingCart className="w-5 h-5" />
              <span>Shopping Cart (3)</span>
            </button>

            <button className="flex items-center space-x-2 w-full px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md">
              <User className="w-5 h-5" />
              <span>Login</span>
            </button>

            <button className="flex items-center space-x-2 w-full px-3 py-2 text-white bg-green-600 hover:bg-green-700 rounded-md">
              <UserPlus className="w-5 h-5" />
              <span>Register</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
