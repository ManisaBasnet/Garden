// // src/components/home-page/FeatureCard.jsx
// import React from 'react';

// const FeatureCard = ({ title, desc, icon }) => {
//   return (
//     <div className="bg-green-50 p-6 rounded-2xl shadow-md hover:shadow-lg transition">
//       <div className="bg-green-100 text-green-700 p-4 rounded-full inline-block mb-4">
//         {/* Directly render the Lucide React icon component */}
//         {icon}
//       </div>
//       <h3 className="text-xl font-semibold mb-2">{title}</h3>
//       <p className="text-gray-600 text-sm">{desc}</p>
//     </div>
//   );
// };

// export default FeatureCard;


// src/components/home-page/FeatureCard.jsx
// import React from 'react';

// const FeatureCard = ({ title, desc, icon }) => {
//   return (
//     <div className="
//       bg-green-50             /* Light green background as seen in image */
//       p-6                     /* Padding inside the card */
//       rounded-2xl             /* Rounded corners matching image */
//       shadow-md               /* Subtle shadow as seen in image */
//       hover:shadow-lg         /* Slightly larger shadow on hover for interactivity */
//       transition-all          /* Smooth transition for hover effects */
//       duration-300            /* Transition duration */
//       ease-in-out             /* Easing function for smooth animation */
//       text-center             /* Center align text and icon within the card */
//       flex flex-col items-center /* Use flexbox for vertical alignment and centering */
//       h-full                  /* Ensure cards in a grid have equal height */
//       border border-green-100 /* Subtle border to define the card */
//     ">
//       <div className="
//         bg-green-100          /* Lighter green background for icon circle */
//         text-green-700        /* Darker green for icon color */
//         p-4                   /* Padding around the icon */
//         rounded-full          /* Perfect circle for icon background */
//         inline-flex           /* Use inline-flex for centering icon inside its div */
//         items-center          /* Center icon vertically */
//         justify-center        /* Center icon horizontally */
//         mb-4                  /* Margin below the icon circle */
//         shadow-sm             /* Subtle shadow on the icon circle */
//       ">
//         {/*
//           Directly render the Lucide React icon component.
//           We use React.cloneElement to ensure consistent sizing (w-8 h-8)
//           even if the icon prop itself doesn't have these classes initially.
//           Added a fallback for robustness.
//         */}
//         {icon && React.isValidElement(icon) ? React.cloneElement(icon, { className: "w-8 h-8" }) : (
//           <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//           </svg>
//         )}
//       </div>
//       <h3 className="
//         text-xl               /* Base font size for title */
//         font-semibold         /* Semi-bold font */
//         text-green-800        /* Dark green for title for readability */
//         mb-2                  /* Margin below title */
//       ">
//         {title}
//       </h3>
//       <p className="
//         text-gray-600         /* Standard gray for description */
//         text-sm               /* Smaller font size for description */
//         leading-relaxed       /* More relaxed line height */
//         flex-grow             /* Allows description to take up available space for equal height */
//       ">
//         {desc}
//       </p>
//     </div>
//   );
// };

// export default FeatureCard;


import React from 'react'

const WhyChooseSection = () => {
  return (
    <div>
       {/* ✅ Why Choose GreenHaven Section */}
      <section className="py-16 px-6 md:px-24 bg-white text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-green-600 mb-6">
          Why Choose Little Nursery?
        </h2>
        <p className="text-gray-600 text-lg max-w-3xl mx-auto mb-12">
          We’re passionate about plants and committed to helping you create the perfect green space.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* 4 feature cards */}
          {[
            {
              title: "Top Quality Plants",
              desc: "Healthy, well-cared-for plants from trusted growers to ensure your garden flourishes.",
              icon: (
                <path d="M12 2l2 7h7l-5.5 4 2 7-6-4-6 4 2-7L3 9h7z" />
              ),
            },
            {
              title: "Expert Guidance",
              desc: "Our nursery experts are here to help with care tips, design ideas, and plant recommendations.",
              icon: (
                <>
                  <path d="M12 20h9" />
                  <path d="M9 4v9a3 3 0 0 0 3 3h9" />
                  <circle cx="6" cy="6" r="3" />
                </>
              ),
            },
            {
              title: "Eco-Friendly Practice",
              desc: "We use sustainable methods and materials that are safe for the environment.",
              icon: (
                <>
                  <path d="M12 2a10 10 0 1 0 10 10" />
                  <path d="M12 12l6-6" />
                </>
              ),
            },
            {
              title: "Customer Support",
              desc: "We’re here for you before and after your purchase. Your garden success is our goal.",
              icon: (
                <>
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </>
              ),
            },
          ].map((item, idx) => (
            <div key={idx} className="bg-green-50 p-6 rounded-2xl shadow-md hover:shadow-lg transition">
              <div className="bg-green-100 text-green-700 p-4 rounded-full inline-block mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  {item.icon}
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default WhyChooseSection



