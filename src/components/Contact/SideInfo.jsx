import React from 'react'
import { MapPin, Phone, Mail, Clock } from "lucide-react";
const SideInfo = () => {
  return (
    <>
    <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
              <div className="flex items-center space-x-4 mb-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <Phone className="w-6 h-6 text-[#45a837]" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Call Us</h3>
                  <p className="text-gray-600">Sun-Fri | 9am-6pm</p>
                  <p className="text-[#45a837]  font-semibold">0400 000 000</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
              <div className="flex items-center space-x-4 mb-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <Mail className="w-6 h-6 text-[#45a837]" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Email Us</h3>
                  <p className="text-gray-600">We'll respond quickly</p>
                  <p className="text-[#45a837] font-semibold">Nursery@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
              <div className="flex items-center space-x-4 mb-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <MapPin className="w-6 h-6 text-[#45a837]" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Visit Us</h3>
                  <p className="text-gray-600">Come say hi</p>
                  <p className="text-[#45a837] font-semibold">Eastern Creek NSW 2766<br /> Austrailia, Sydney</p>
                </div>
              </div>
              
            </div>

            <div className="bg-[#45a837] rounded-2xl p-6 text-white">
              <div className="flex items-center space-x-4 mb-4">
                <div className="bg-white/20 p-3 rounded-full">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div >
                  <h3 className="font-semibold">Business Hours</h3>
                  <p className="text-green-100">Always here for you</p>
                  <p>Sunday - Friday: 9:00 AM - 6:00 PM</p>
                <p>Saturday: Closed</p>
                </div>
              </div>
             
            </div>
          </div>
    </>
  )
}

export default SideInfo
