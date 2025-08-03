import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Sprout } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white text-green-600 pt-16 pb-10">

      <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-15 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {/* Logo and Description */}
        <div className="space-y-4">
  <Link
    to="/"
    className="flex items-center gap-3 text-2xl font-bold text-[#45a837]"
    style={{ fontFamily: "'Dancing Script', cursive" }}
  >
    <Sprout className="w-10 h-10" />
    <span className="tracking-wide">Little Nursery</span>
  </Link>


          <p className="text-sm leading-relaxed max-w-xs  italic text-justify text-green-600 ">
            A garden is a carefully cultivated space where nature and creativity come together to create beauty, tranquility, and growth. It can be a small backyard oasisA garden is a carefully cultivated space .
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-5 border-b border-green-300 pb-2">Quick Links</h3>
          <nav className="flex flex-col space-y-2 text-sm">
            <Link to="/" className="hover:text-green-700 hover:underline">Home</Link>
            <Link to="/about-us" className="hover:text-green-700 hover:underline">About Us</Link>
            <Link to="/products" className="hover:text-green-700 hover:underline">Our Products</Link>
            <Link to="/contact-us" className="hover:text-green-700 hover:underline">Contact Us</Link>
          </nav>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-lg font-semibold mb-5 border-b border-green-300 pb-2">Categories</h3>
          <ul className="space-y-2 text-sm list-disc list-inside">
            <li className="hover:text-green-700 cursor-pointer">Flower Plants</li>
            <li className="hover:text-green-700 cursor-pointer">Seed Balls</li>
            <li className="hover:text-green-700 cursor-pointer">Vegetable Plants</li>
            <li className="hover:text-green-700 cursor-pointer">Return Gifts</li>
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <h3 className="text-lg font-semibold mb-5 border-b border-green-300 pb-2">Connect With Us</h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2">
              <MailIcon className="w-5 h-5 text-green-600" />
              <a href="mailto:info@littlenursery.com" className="hover:text-green-700 underline">
                info@littlenursery.com
              </a>
            </div>
            <div className="flex items-center gap-2">
              <PhoneIcon className="w-5 h-5 text-green-600" />
              <a href="tel:+1234567890" className="hover:text-green-700 underline">
                (123) 456-7890
              </a>
            </div>
          </div>

          <div className="flex gap-4 mt-6">
            <SocialIcon href="#" label="Facebook" Icon={Facebook} />
            <SocialIcon href="#" label="Instagram" Icon={Instagram} />
            <SocialIcon href="#" label="Twitter" Icon={Twitter} />
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-10 border-t pt-6 text-center text-sm text-green-600 font-medium">
        &copy; {new Date().getFullYear()} Little Nursery. All rights reserved.
      </div>
    </footer>
  );
}

// Social Icon Reusable Component
function SocialIcon({ href, label, Icon, className }) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className={`p-2 rounded-full text-green-600 hover:bg-green-600 hover:text-white transition-all duration-300 shadow ${className}`}
    >
      <Icon className="w-5 h-5" />
    </a>
  );
}

// Mail Icon
function MailIcon(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-5 h-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
      {...props}
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

// Phone Icon
function PhoneIcon(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-5 h-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
      {...props}
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.19 19a19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2 4.11 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
