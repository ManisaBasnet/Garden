// // src/components/home-page/HeroSlider.jsx
// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom'; // Import Link for navigation

// const HeroSlider = ({ slides, isLoading, setIsLoading }) => {
//   const [current, setCurrent] = useState(0);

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
//   }, [slides, setIsLoading]); // Added slides and setIsLoading to dependency array

//   // Auto slide
//   useEffect(() => {
//     if (isLoading) return;
//     const interval = setInterval(() => {
//       setCurrent((prev) => (prev + 1) % slides.length);
//     }, 5000);
//     return () => clearInterval(interval);
//   }, [isLoading, slides.length]); // Added slides.length to dependency array

//   return (
//     <div className="h-screen w-full relative overflow-hidden">
//       {slides.map((slide, index) => (
//         <div
//           key={index}
//           className={`absolute inset-0 transition-opacity duration-1000 ${
//             index === current ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
//           }`}
//         >
//           <img
//             src={slide.image}
//             alt={`Slide ${index}`}
//             className="w-full h-full object-cover"
//           />

//           <div className="absolute inset-0  bg-opacity-40 flex flex-col justify-center items-start px-10 md:px-24 text-white">
//             <h1 className="text-4xl md:text-6xl font-bold mb-4 max-w-2xl">
//               {slide.title}
//             </h1>
//             <p className="text-lg md:text-xl mb-6 max-w-xl">{slide.subtitle}</p>
//             <Link to={slide.link || "#"}> {/* Use Link for navigation */}
//               <button className="bg-[#45a837] hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-full transition">
//                 {slide.buttonText}
//               </button>
//             </Link>
//           </div>
//         </div>
//       ))}

//       {/* Dot indicators */}
//       <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
//         {slides.map((_, index) => (
//           <div
//             key={index}
//             className={`w-3 h-3 rounded-full ${
//               current === index ? "bg-[#45a837]" : "bg-white/70"
//             } transition cursor-pointer`}
//             onClick={() => setCurrent(index)} // Allow clicking dots to change slide
//           ></div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default HeroSlider;



// src/components/home-page/HeroSlider.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // Import Link for navigation

const HeroSlider = ({ slides, isLoading, setIsLoading }) => {
  const [current, setCurrent] = useState(0);

  // Preload all images
  useEffect(() => {
    let loaded = 0;
    slides.forEach((slide) => {
      const img = new Image();
      img.src = slide.image;
      img.onload = () => {
        loaded++;
        if (loaded === slides.length) {
          setIsLoading(false);
        }
      };
      img.onerror = () => {
        console.error(`Failed to load: ${slide.image}`);
        loaded++;
        if (loaded === slides.length) {
          setIsLoading(false);
        }
      };
    });
  }, [slides, setIsLoading]);

  // Auto slide
  useEffect(() => {
    if (isLoading) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isLoading, slides.length]);

  return (
    // <div className="h-screen w-full  relative overflow-hidden">
    //   {slides.map((slide, index) => (
    //     <div
    //       key={index}
    //       className={`absolute inset-0 transition-opacity duration-1000 ${
    //         index === current ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
    //       }`}
    //     >
    //       <img
    //         src={slide.image}
    //         alt={`Slide ${index}`}
    //         className="w-full h-full object-cover"
    //       />

    //       {/* Centered Overlay Box for Text and Button */}
    //       <div className="absolute inset-0 flex items-center justify-center p-4">
    //         <div className="bg-black bg-opacity-60 rounded-lg p-6 md:p-10 max-w-xl w-full text-center shadow-2xl">
    //           <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
    //             {slide.title}
    //           </h1>
    //           <p className="text-base md:text-lg text-white mb-8 opacity-90">
    //             {slide.subtitle}
    //           </p>
    //           <Link to={slide.link || "#"}>
    //             <button className="bg-[#45a837] hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-lg transition transform hover:scale-105 shadow-md cursor-pointer">
    //               {slide.buttonText}
    //             </button>
    //           </Link>
    //         </div>
    //       </div>
    //     </div>
    //   ))}

    //   {/* Dot indicators */}
    //   <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
    //     {slides.map((_, index) => (
    //       <div
    //         key={index}
    //         className={`w-3 h-3 rounded-full ${
    //           current === index ? "bg-[#45a837]" : "bg-white/70"
    //         } transition cursor-pointer`}
    //         onClick={() => setCurrent(index)}
    //       ></div>
    //     ))}
    //   </div>
    // </div>
    <>
      <div className="relative w-full h-screen overflow-hidden bg-black font-sans select-none">
      {/* Slides container */}
      <div
        className="flex h-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div key={index} className="flex-shrink-0 w-full h-full relative">
            <img
              src={slide.image}
              alt={`Slide ${index}`}
              className="w-full h-full object-cover brightness-75"
              draggable={false}
            />
            <div className="absolute  inset-0 bg-black/60 flex flex-col justify-center items-start px-15 md:px-15 text-white">
              {/* <h1 className="text-4xl md:text-6xl font-bold mb-4 max-w-2xl drop-shadow-lg">
                {slide.title}
              </h1>
              <p className="text-lg md:text-xl mb-6 max-w-xl drop-shadow-md">
                {slide.subtitle}
              </p>
              <Link to={slide.link} className='cursor-pointer'>
                 <button className="bg-[#45a837] hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-full transition cursor-pointer">
                {slide.buttonText}
              </button>
              </Link> */}
              <div className=''>
                <h1 className="text-4xl md:text-6xl font-bold mb-4 max-w-2xl drop-shadow-lg">
                {slide.title}
              </h1>
              <p className="text-lg md:text-xl mb-6 max-w-xl drop-shadow-md">
                {slide.subtitle}
              </p>
              <Link to={slide.link} className='cursor-pointer'>
                 <button className="bg-[#45a837] hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-full transition cursor-pointer">
                {slide.buttonText}
              </button>
              </Link>
              </div>
             
            </div>
          </div>
        ))}
      </div>

      {/* Dot indicators */}
      <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full focus:outline-none cursor-pointer ${
              current === index ? "bg-[#45a837]" : "bg-white/70"
            } transition`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
      </div>
    </>
  );
};

export default HeroSlider;