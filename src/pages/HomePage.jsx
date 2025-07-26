// import React, { useEffect, useState } from "react";
// import small from "../assets/picture/small.jpg";
// import flowers from "../assets/picture/flowers.jpg";
// import green from "../assets/picture/green.jpg";

// const slides = [
//   {
//     image: small,
//     title: "Shaping the Future of Gardening",
//     subtitle: "A garden is a friend you can visit anytime",
//     buttonText: "About Us",
//   },
//   {
//     image: flowers,
//     title: "Grow With Nature",
//     subtitle: "Green your space with our vibrant nursery collection",
//     buttonText: "Explore Shop",
//   },
//   {
//     image: green,
//     title: "Fresh Plants, Fresh Air",
//     subtitle: "Make your home a greener place",
//     buttonText: "View Services",
//   },
// ];

// export default function App() {
//   const [current, setCurrent] = useState(0);
//   const [isLoading, setIsLoading] = useState(true);

//   // Preload all images
//   useEffect(() => {
//     let loaded = 0;
//     slides.forEach((slide) => {
//       const img = new Image();
//       img.src = slide.image;
//       img.onload = () => {
//         loaded++;
//         if (loaded === slides.length) {
//           setIsLoading(false);
//         }
//       };
//       img.onerror = () => {
//         console.error(`Failed to load: ${slide.image}`);
//         loaded++;
//         if (loaded === slides.length) {
//           setIsLoading(false);
//         }
//       };
//     });
//   }, []);

//   // Auto slide
//   useEffect(() => {
//     if (isLoading) return;
//     const interval = setInterval(() => {
//       setCurrent((prev) => (prev + 1) % slides.length);
//     }, 5000);
//     return () => clearInterval(interval);
//   }, [isLoading]);

//   if (isLoading) {
//     return (
//       <div className="h-screen w-full flex justify-center items-center bg-black text-white text-2xl">
//         Loading...
//       </div>
//     );
//   }

//   return (

//     <div className=" font-sans relative">
//       {/* 🌿 Sliding Image Section */}
//       <div className="h-screen  w-full relative overflow-hidden">
//         {slides.map((slide, index) => (
//           <div
//             key={index}
//             className={`absolute inset-0 transition-opacity duration-1000 ${
//               index === current ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
//             }`}
//           >
//             <img
//               src={slide.image}
//               alt={`Slide ${index}`}
//               className="w-full h-full object-cover"
//               />

//             <div className="absolute inset-0 bg-opacity-40 flex flex-col justify-center items-start px-10 md:px-24 text-white">
//               <h1 className="text-4xl md:text-6xl font-bold mb-4 max-w-2xl">
//                 {slide.title}
//               </h1>
//               <p className="text-lg md:text-xl mb-6 max-w-xl">{slide.subtitle}</p>
//               <button className="bg-[#45a837] hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-full transition">
//                 {slide.buttonText}
//               </button>
//             </div>
//           </div>
//         ))}

//         {/* Dot indicators */}
//         <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
//           {slides.map((_, index) => (
//             <div
//               key={index}
//               className={`w-3 h-3 rounded-full ${
//                 current === index ? "bg-[#45a837]" : "bg-white/70"
//               } transition`}
//             ></div>
//           ))}
//         </div>
//       </div>


//       {/* ✅ Why Choose GreenHaven Section */}
//       <section className="py-16 px-6 md:px-24 bg-white text-center">
//         <h2 className="text-4xl md:text-5xl font-bold text-green-600 mb-6">
//           Why Choose GreenHaven?
//         </h2>
//         <p className="text-gray-600 text-lg max-w-3xl mx-auto mb-12">
//           We’re passionate about plants and committed to helping you create the perfect green space.
//         </p>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//           {/* 4 feature cards */}
//           {[
//             {
//               title: "Top Quality Plants",
//               desc: "Healthy, well-cared-for plants from trusted growers to ensure your garden flourishes.",
//               icon: (
//                 <path d="M12 2l2 7h7l-5.5 4 2 7-6-4-6 4 2-7L3 9h7z" />
//               ),
//             },
//             {
//               title: "Expert Guidance",
//               desc: "Our nursery experts are here to help with care tips, design ideas, and plant recommendations.",
//               icon: (
//                 <>
//                   <path d="M12 20h9" />
//                   <path d="M9 4v9a3 3 0 0 0 3 3h9" />
//                   <circle cx="6" cy="6" r="3" />
//                 </>
//               ),
//             },
//             {
//               title: "Eco-Friendly Practice",
//               desc: "We use sustainable methods and materials that are safe for the environment.",
//               icon: (
//                 <>
//                   <path d="M12 2a10 10 0 1 0 10 10" />
//                   <path d="M12 12l6-6" />
//                 </>
//               ),
//             },
//             {
//               title: "Customer Support",
//               desc: "We’re here for you before and after your purchase. Your garden success is our goal.",
//               icon: (
//                 <>
//                   <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
//                   <polyline points="7 10 12 15 17 10" />
//                   <line x1="12" y1="15" x2="12" y2="3" />
//                 </>
//               ),
//             },
//           ].map((item, idx) => (
//             <div key={idx} className="bg-green-50 p-6 rounded-2xl shadow-md hover:shadow-lg transition">
//               <div className="bg-green-100 text-green-700 p-4 rounded-full inline-block mb-4">
//                 <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//                   {item.icon}
//                 </svg>
//               </div>
//               <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
//               <p className="text-gray-600 text-sm">{item.desc}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* 🌱 Popular Garden Essentials Section */}
//       <section className="bg-green-50 py-16 px-6 md:px-24 text-center">
//         <h2 className="text-4xl md:text-5xl font-bold text-green-800 mb-4">
//           Popular Garden Essentials
//         </h2>
//         <p className="text-gray-600 text-lg max-w-3xl mx-auto mb-12">
//           Everything you need to make your garden flourish
//         </p>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
//           {[
//             {
//               title: "Classic Rose Bush",
//               desc: "Fragrant and beautiful, a garden favorite",
//               price: "$29.99",
//               image: "/assets/products/rose.jpg",
//             },
//             {
//               title: "Organic Vegetable Seed Pack",
//               desc: "Start your own healthy, organic garden",
//               price: "$14.99",
//               image: "/assets/products/seeds.jpg",
//             },
//             {
//               title: "Decorative Pots Set",
//               desc: "Stylish and durable pots to complement your plants",
//               price: "$39.99",
//               image: "/assets/products/pots.jpg",
//             },
//             {
//               title: "Premium Potting Soil",
//               desc: "Nutrient-rich soil mix for all plant types",
//               price: "$9.99",
//               image: "/assets/products/soil.jpg",
//             },
//             {
//               title: "Organic Fertilizer",
//               desc: "Safe and effective nutrients for healthy growth",
//               price: "$12.50",
//               image: "/assets/products/fertilizer.jpg",
//             },
//             {
//               title: "Gardening Tool Kit",
//               desc: "Everything you need to dig, prune, and plant",
//               price: "$24.99",
//               image: "/assets/products/tools.jpg",
//             },
//           ].map((product, idx) => (
//             <div
//               key={idx}
//               className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden"
//             >
//               <img
//                 src={product.image}
//                 alt={product.title}
//                 className="h-48 w-full object-cover"
//               />
//               <div className="p-6 text-left">
//                 <h3 className="text-xl font-semibold text-green-800 mb-1">
//                   {product.title}
//                 </h3>
//                 <p className="text-gray-600 text-sm mb-3">{product.desc}</p>
//                 <div className="flex items-center justify-between">
//                   <span className="text-green-600 font-bold text-lg">{product.price}</span>
//                   <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition">
//                     Add to Cart
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Button to More Products */}
//         <div className="mt-12">
//           <a href="/products">
//             <button className="bg-[#45a837] hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-full transition text-lg">
//               See More Products →
//             </button>
//           </a>
//         </div>
//       </section>
//       </div>
//   );
// }


// src/Home.jsx
import React, { useState } from "react";

// Import components
import HeroSlider from "../components/home-page/HeroSlider";
import WhyChooseSection from "../components/home-page/WhyChooseSection";
// import PopularEssentialsSection from "../components/home-page/PopularEssentialsSection";
import allProducts from "../data/ProductsPage/product.js";
// Import data
import { slidesData } from "../components/home-page/data";
import TopProductsSection from "../components/product-page/TopProductsSection";
import { Link } from "react-router-dom";


export default function Home() {
  const [isLoading, setIsLoading] = useState(true);


  const [wishlist, setWishlist] = useState([]);

   const handleWishlist = (id) => {
    setWishlist((prevWishlist) =>
      prevWishlist.includes(id)
        ? prevWishlist.filter((item) => item !== id)
        : [...prevWishlist, id]
    );
  };

  return (
    <div className="font-sans relative">
      {isLoading && (
        <div className="h-screen w-full flex justify-center items-center bg-black text-white text-2xl">
          Loading...
        </div>
      )}

      <div className={`${isLoading ? 'hidden' : 'block'}`}>
        {/* 🌿 Sliding Image Section */}
        <HeroSlider slides={slidesData} isLoading={isLoading} setIsLoading={setIsLoading} />

        {/* ✅ Why Choose GreenHaven Section */}
        <WhyChooseSection />

        {/* 🌱 Popular Garden Essentials Section */}
        {/* <PopularEssentialsSection /> */}

         <div className="max-w-7xl mx-auto px-6 py-12">
          <TopProductsSection 
                allProducts={allProducts}
                onWishlist={handleWishlist}
                wishlist={wishlist}  
          /> 

           {/* Button to More Products */}
      <div className="mt-12">
        <Link to="/products"> {/* Use Link for proper routing */}
          <button className="bg-[#45a837] hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-full transition text-lg cursor-pointer">
            See More Products →
          </button>
        </Link>
      </div>

        

         </div>
      
      </div>
    </div>
  );
}