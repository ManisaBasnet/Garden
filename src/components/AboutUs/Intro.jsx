import React from 'react'
import { Leaf, Award, ShoppingCart, Phone } from "lucide-react"
import { Link } from "react-router-dom";
import GardenIntro from "../../assets/AboutImg/GardenIntro.jpg"
import { Link } from "react-router-dom";

const Intro = () => {
  const handleScrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative py-20 px-20">
      <div className="w-full mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side Text */}
          <div className="space-y-6">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
              <Leaf className="w-4 h-4 mr-2" />
              Growing Since 2000
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Nurturing Nature,
              <span className="text-[#45a837]"> Growing Dreams</span>
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed text-justify">
              For over two decades, Little Nursery has been your trusted partner in creating beautiful gardens
              and green spaces. From humble beginnings as a small family business, we've grown into the region's
              premier destination for plants, seeds, and gardening supplies.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/products">

              <button className="px-6 py-3 bg-[#45a837] hover:bg-[#44a837e0] text-white cursor-pointer font-medium rounded-lg transition-colors flex items-center gap-2">
                <ShoppingCart className="w-4 h-4" />
                Shop Now
              </button>
            </Link>
              <button 
                onClick={handleScrollToContact}
                className="px-6 py-3 border border-gray-300 bg-white hover:bg-gray-100 text-gray-800 cursor-pointer font-medium rounded-lg shadow-sm hover:shadow-md transition-all duration-200 flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-green-600" />
                Contact Us
              </button>
            </div>
          </div>

          {/* Right Side Image */}
          <div className="relative">
            <img
              src={GardenIntro}
              alt="Green Haven Nursery greenhouse filled with lush plants"
              className="rounded-2xl shadow-2xl object-cover w-full"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-3 rounded-full">
                  <Award className="w-6 h-6 text-[#45a837]" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">25+ Years</p>
                  <p className="text-sm text-gray-600">of Excellence</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Intro
