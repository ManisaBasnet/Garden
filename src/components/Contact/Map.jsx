import React from 'react'

const Map = () => {
  return (
    <>
    <div className="mt-16 max-w-8xl mx-auto bg-gray-100 rounded-2xl p-8 shadow-lg border border-gray-200">
          <h3 className="text-2xl font-bold text-[#45a837] mb-6 text-center">Find Us Here</h3>
          <div className="relative h-[400px] rounded-xl overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d857.6863971778379!2d151.2144277442247!3d-33.85696284071389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b12ae665e892fdd%3A0x3133f8d75a1ac251!2sSydney%20Opera%20House!5e1!3m2!1sen!2snp!4v1753680576800!5m2!1sen!2snp"  
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-xl"
            ></iframe>
          </div>
        </div>
    </>
  )
}

export default Map
