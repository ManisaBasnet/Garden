import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Sprout } from "lucide-react";

export default function Footer() {
  return (

    <footer className="bg-green-50 py-12 md:py-16 text-gray-700">
      <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand/Logo Section */}
        <div className="flex flex-col items-start space-y-4">
          <Link href="#" className="flex items-center gap-2 text-lg font-bold text-green-700">
            <Sprout className="w-6 h-6" />
            <span>Little  Nursery</span>
          </Link>
          <p className="text-sm text-gray-600">
            Nurturing young minds and fostering growth in a loving environment.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="grid gap-2">
          <h3 className="text-md font-semibold text-gray-800 mb-2">Quick Links</h3>
          <Link href="#" className="text-sm hover:underline underline-offset-4">About Us</Link>
          <Link href="#" className="text-sm hover:underline underline-offset-4">Our Programs</Link>
          <Link href="#" className="text-sm hover:underline underline-offset-4">Admissions</Link>
          <Link href="#" className="text-sm hover:underline underline-offset-4">Contact Us</Link>
        </div>

        {/* Resources Links */}
        <div className="grid gap-2">
          <h3 className="text-md font-semibold text-gray-800 mb-2">Resources</h3>
          <Link href="#" className="text-sm hover:underline underline-offset-4">Parent Portal</Link>
          <Link href="#" className="text-sm hover:underline underline-offset-4">FAQs</Link>
          <Link href="#" className="text-sm hover:underline underline-offset-4">Blog</Link>
          <Link href="#" className="text-sm hover:underline underline-offset-4">Testimonials</Link>
        </div>

        {/* Contact & Social Media */}
        <div className="grid gap-4">
          <h3 className="text-md font-semibold text-gray-800 mb-2">Connect With Us</h3>
          <div className="flex items-center gap-2 text-sm">
            <MailIcon className="w-4 h-4" />
            <span>info@littlenursery.com</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <PhoneIcon className="w-4 h-4" />
            <span>(123) 456-7890</span>
          </div>
          <div className="flex gap-4 mt-2">
            <Link href="#" aria-label="Facebook" className="text-gray-600 hover:text-green-600">
              <Facebook className="w-5 h-5" />
            </Link>
            <Link href="#" aria-label="Instagram" className="text-gray-600 hover:text-green-600">
              <Instagram className="w-5 h-5" />
            </Link>
            <Link href="#" aria-label="Twitter" className="text-gray-600 hover:text-green-600">
              <Twitter className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} Little Nursery. All rights reserved.</p>
      </div>
    </footer>
  );

}

function MailIcon(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function PhoneIcon(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.65A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
