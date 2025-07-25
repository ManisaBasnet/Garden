import React from 'react'

const Map = () => {
  return (
    <>
    <div className="mt-16 max-w-8xl mx-auto bg-gray-100 rounded-2xl p-8 shadow-lg border border-gray-200">
          <h3 className="text-2xl font-bold text-green-700 mb-6 text-center">Find Us Here</h3>
          <div className="relative h-[400px] rounded-xl overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4241.143179663927!2d150.85026110591798!3d-33.78956259828277!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b129a1aa4192d3f%3A0x74fd324e13da23f0!2sCor%20Brouwer%20Reserve!5e1!3m2!1sen!2snp!4v1753170135883!5m2!1sen!2snp" 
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
