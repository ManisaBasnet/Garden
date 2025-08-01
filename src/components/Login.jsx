// import React, { useState } from 'react'
// import { toast, ToastContainer } from 'react-toastify';


// // Import icons from react-icons
// import { FaEye, FaEyeSlash } from 'react-icons/fa'; 
// import { Link } from 'react-router-dom';

// const Login = () => {

//   // state for hide/view password
//    const [showPassword, setShowPassword] = useState(false);

//   //  funciton to toogle 
//   const togglePassword = () => setShowPassword(!showPassword);
 

//   // state management for login form 
//   const [formData, setFormData] = useState({
//           email: "",
//           password: "",
//       });

//   // state for error
//   const [error, setError] = useState("");
  
//   // funciton to register form submission
//      const handleLoginFormSubmit = (e) => {
//         e.preventDefault(); // to avoid reload
  
//          // Clear previous error message
//         setError(""); 

//         // client-side validation

//           // regex for input fields validation
//           const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
       
  
//           // verifying regex
//           // for email
//           if (!emailRegex.test(formData.email)) {
//               setError("Please enter a valid email address (e.g., example@domain.com).");
//               return;
//           }
  
  
//           // If all checks pass, clear any existing error and proceed
//           setError("");
  
//           // react toast
//           toast.success('Welcome, Back login successfull!', {
//               position: "top-center",
//               autoClose: 1000,
//               hideProgressBar: false,
//               closeOnClick: false,
//               pauseOnHover: true,
//               draggable: true,
//               progress: undefined,
//               theme: "dark",
//           });
  
//           console.log("Login Form submitted");
//           console.log(formData);
  
//           // resetting the form data
//           setFormData({
//               email: "",
//               password: "",
//           })
//       };
  
//       // function to handle input change 
//       const handleInputChange = (e) => {
//           const { name, value } = e.target; // getting the value typed in form 
//           setFormData((prevData) => ({
//               ...prevData, // adding all the previous form data
//               [name]: value
//           }));
//       };
        
   
      

//   return (
//     <section>
//       <ToastContainer />
//     <div className="min-h-screen bg-white flex flex-col justify-center py-12 sm:px-6 lg:px-8">
//   <div className="sm:mx-auto sm:w-full sm:max-w-md">
//     <div className="bg-white py-8 px-4 shadow-lg sm:rounded-lg sm:px-10">
//       {/* Header */}
//       <div className="text-center mb-8">
//         <h2 className="text-2xl sm:text-3xl font-bold text-black">
//           Welcome Back
//         </h2>
//         <p className="mt-2 text-sm sm:text-base text-gray-600">
//           Please sign in to your account
//         </p>
//       </div>
//       {/* Form */}
//       <form 
//         onSubmit={handleLoginFormSubmit}
//         className="space-y-6"
//       >
//         {/* Email */}
//         <div>
//           <label 
//             className="block text-sm font-medium text-gray-700" htmlFor="email"
//           >   
//             Email Address
//           </label>
//           <input 
//             value={formData.email}
//             onChange={handleInputChange}
//             name='email'
//             type="email" 
//             id="email" 
//             className="mt-1 block w-full text-black px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4F39F6] focus:border-[#4F39F6] focus:outline-[#4F39F6]" required />
//         </div>
//         {/* Password */}
//         <div>
//           <label 
//             className="block text-sm font-medium text-gray-700" htmlFor="password"
//           >
//             Password
//           </label>
//           <div className="mt-1 relative">
//             <input 
//               value={formData.password}
//               onChange={handleInputChange}
//               // type="password" 
//               type={showPassword ? "text" : "password"}
//               id="password" 
//               name='password'
//               autoComplete='password'
//               className="block w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4F39F6] focus:border-[#4F39F6] focus:outline-[#4F39F6]" 
//                 required 
//               />
//               <div 
//                 className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer" 
//                 onClick={togglePassword}
//               >
//                  {showPassword ? (
//                     <FaEyeSlash className="h-5 w-5 text-gray-500 hover:text-gray-700" /> // React Icon for eye-slash
//                      ) : (
//                            <FaEye className="h-5 w-5 text-gray-500 hover:text-gray-700" /> // React Icon for eye
//                           )}
//                </div>
//             <button 
//               type="button" 
//               className="absolute inset-y-0 right-0 pr-3 flex items-center"> 
//             </button>
//           </div>
//         </div>
//         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
//           <div className="flex items-center">
//             <input 
//               type="checkbox" 
//               id="remember" 
//               className="h-4 w-4 text-[#45a837] focus:ring-[#45a837] border-gray-300 rounded" 
//             />
//             <label 
//               htmlFor="remember" 
//               className="ml-2 block text-sm text-gray-700"
//             >
//               Remember me
//             </label>
//             {
//               error && <p className='text-red-600 text-sm font-medium animate-pulse'>{error}</p>
//             }
//           </div>
//           <Link to="/forgot-password" className="text-sm text-red-600 hover:text-red-700">Forgot password?</Link>
//         </div>
//         <button 
//           type="submit" 
//           className="cursor-pointer w-full flex justify-center py-2 px-4 sm:py-3 border border-transparent rounded-lg shadow-sm text-sm sm:text-base font-medium text-white bg-[#45a837] hover:bg-[#45a837] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#45a837]"
//         >
//           <span>Log In</span>
//         </button>
//       </form>
//       <p className="mt-6 text-center text-sm">
//         Don't have an account?
//         <Link 
//           to="/register" 
//           className="font-medium px-2 text-[#45a837] hover:text-[#45a837]"
//         >
//           Register now
//         </Link>
//       </p>
//     </div>
//   </div>
// </div>

//     </section>
//   )
// }

// export default Login


import { Leaf, Play, Pause } from 'lucide-react';
import React, { useState, useRef } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import login_video from '../assets/video/login_video.mp4'
import { toast, ToastContainer } from 'react-toastify';

const Login = () => {
  // state for hide/view password
  const [showPassword, setShowPassword] = useState(false);
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);

  // function to toggle password visibility
  const togglePassword = () => setShowPassword(!showPassword);

  // function to toggle video play/pause
  const toggleVideoPlayback = () => {
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  // state management for login form
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  // state for error and success messages
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // function to handle login form submission
  const handleLoginFormSubmit = (e) => {
    e.preventDefault(); // to avoid reload

    // Clear previous error and success messages
    setError('');
    setSuccessMessage('');

    // client-side validation
    // regex for email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // verifying regex for email
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address (e.g., example@domain.com).');
      return;
    }

    // If all checks pass, clear any existing error and proceed
    setError('');
    setSuccessMessage('Welcome back! Login successful.');
    //  react toast
          toast.success('Welcome, Back login successfull!', {
              position: "top-center",
              autoClose: 1000,
              hideProgressBar: false,
              closeOnClick: false,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
              theme: "dark",
          });

    console.log('Login Form submitted');
    console.log(formData);

    // resetting the form data
    setFormData({
      email: '',
      password: '',
    });

    // Clear the success message after a few seconds
    setTimeout(() => {
      setSuccessMessage('');
    }, 3000);
  };

  // function to handle input change
  const handleInputChange = (e) => {
    const { name, value } = e.target; // getting the value typed in form
    setFormData((prevData) => ({
      ...prevData, // adding all the previous form data
      [name]: value,
    }));
  };

  return (
    <div className="flex min-h-screen antialiased bg-gray-50 text-gray-800">
      <ToastContainer />
      <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:flex-none lg:px-20 xl:px-24">
        <div className="mx-auto w-full max-w-sm lg:w-96">
          <div className="flex flex-col space-y-4">
            {/* Logo section */}
            <div className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-10 h-10 bg-green-600 rounded-full">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Little Nursery</span>
            </div>
            {/* Header section */}
            <div className="mt-8">
              <h2 className="text-3xl font-extrabold text-gray-900">
                Welcome Back!
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                Please Log in to your account.
              </p>
            </div>
          </div>

          {/* Form section */}
          <div className="mt-8">
            <div className="space-y-6">
              {/* Display success/error messages */}
              {successMessage && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative" role="alert">
                  <span className="block sm:inline">{successMessage}</span>
                </div>
              )}
              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                  <span className="block sm:inline">{error}</span>
                </div>
              )}
              <form className="space-y-6" onSubmit={handleLoginFormSubmit}>
                {/* Email input */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Email Address
                  </label>
                  <div className="mt-1">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      autoComplete="email"
                      required
                      className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#45a837] focus:border-[#45a837] sm:text-sm"
                    />
                  </div>
                </div>

                {/* Password input */}
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                    Password
                  </label>
                  <div className="mt-1 relative">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={handleInputChange}
                      autoComplete="current-password"
                      required
                      className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#45a837] focus:border-[#45a837] sm:text-sm"
                    />
                    <span className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer" onClick={togglePassword}>
                      {showPassword ? (
                        <FaEyeSlash className="h-5 w-5 text-gray-500 hover:text-gray-700" />
                      ) : (
                        <FaEye className="h-5 w-5 text-gray-500 hover:text-gray-700" />
                      )}
                    </span>
                  </div>
                </div>

                {/* Checkbox and Forgot Password link */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-[#45a837] focus:ring-[#45a837] border-gray-300 rounded" />
                    <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                      Remember me
                    </label>
                  </div>
                  <div className="text-sm">
                    <Link to="/forgot-password" className="font-medium text-red-600 hover:text-red-500">
                      Forgot password?
                    </Link>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex space-x-4">
                  <button
                    type="submit"
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#45a837] hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#45a837] cursor-pointer"
                  >
                    Log In
                  </button>
                  <Link to="/register"
                    className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#45a837]"
                  >
                    Create account
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Video side */}
      <div className="hidden lg:block relative w-full lg:flex-1">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src={login_video}
          autoPlay
          loop
          muted
        />
        {/* Decorative shapes and play/pause button */}
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-white opacity-40"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
          <div
            className="bg-[#FFD700] rounded-full p-4 cursor-pointer shadow-lg"
            onClick={toggleVideoPlayback}
          >
            {isPlaying ? (
              <Pause className="h-10 w-10 text-white" />
            ) : (
              <Play className="h-10 w-10 text-white" />
            )}
          </div>
        </div>
        {/* Background decorative shapes */}
        <div className="absolute inset-0 z-0">
          <div className="absolute w-[20vw] h-[40vh] bg-green-500 opacity-20 transform -rotate-45 left-[5vw] top-[10vh] rounded-full"></div>
          <div className="absolute w-[15vw] h-[30vh] bg-green-500 opacity-15 transform rotate-30 right-[5vw] bottom-[15vh] rounded-full"></div>
          <div className="absolute w-[25vw] h-[50vh] bg-green-500 opacity-10 transform rotate-15 left-[15vw] bottom-[20vh] rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default Login;
