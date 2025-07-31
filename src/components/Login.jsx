import React, { useState } from 'react'
import { toast, ToastContainer } from 'react-toastify';


// Import icons from react-icons
import { FaEye, FaEyeSlash } from 'react-icons/fa'; 
import { Link } from 'react-router-dom';

const Login = () => {

  // state for hide/view password
   const [showPassword, setShowPassword] = useState(false);

  //  funciton to toogle 
  const togglePassword = () => setShowPassword(!showPassword);
 

  // state management for login form 
  const [formData, setFormData] = useState({
          email: "",
          password: "",
      });

  // state for error
  const [error, setError] = useState("");
  
  // funciton to register form submission
     const handleLoginFormSubmit = (e) => {
        e.preventDefault(); // to avoid reload
  
         // Clear previous error message
        setError(""); 

        // client-side validation

          // regex for input fields validation
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
       
  
          // verifying regex
          // for email
          if (!emailRegex.test(formData.email)) {
              setError("Please enter a valid email address (e.g., example@domain.com).");
              return;
          }
  
  
          // If all checks pass, clear any existing error and proceed
          setError("");
  
          // react toast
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
  
          console.log("Login Form submitted");
          console.log(formData);
  
          // resetting the form data
          setFormData({
              email: "",
              password: "",
          })
      };
  
      // function to handle input change 
      const handleInputChange = (e) => {
          const { name, value } = e.target; // getting the value typed in form 
          setFormData((prevData) => ({
              ...prevData, // adding all the previous form data
              [name]: value
          }));
      };
        
   
      

  return (
    <section>
      <ToastContainer />
    <div className="min-h-screen bg-white flex flex-col justify-center py-12 sm:px-6 lg:px-8">
  <div className="sm:mx-auto sm:w-full sm:max-w-md">
    <div className="bg-white py-8 px-4 shadow-lg sm:rounded-lg sm:px-10">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-black">
          Welcome Back
        </h2>
        <p className="mt-2 text-sm sm:text-base text-gray-600">
          Please sign in to your account
        </p>
      </div>
      {/* Form */}
      <form 
        onSubmit={handleLoginFormSubmit}
        className="space-y-6"
      >
        {/* Email */}
        <div>
          <label 
            className="block text-sm font-medium text-gray-700" htmlFor="email"
          >   
            Email Address
          </label>
          <input 
            value={formData.email}
            onChange={handleInputChange}
            name='email'
            type="email" 
            id="email" 
            className="mt-1 block w-full text-black px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4F39F6] focus:border-[#4F39F6] focus:outline-[#4F39F6]" required />
        </div>
        {/* Password */}
        <div>
          <label 
            className="block text-sm font-medium text-gray-700" htmlFor="password"
          >
            Password
          </label>
          <div className="mt-1 relative">
            <input 
              value={formData.password}
              onChange={handleInputChange}
              // type="password" 
              type={showPassword ? "text" : "password"}
              id="password" 
              name='password'
              autoComplete='password'
              className="block w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4F39F6] focus:border-[#4F39F6] focus:outline-[#4F39F6]" 
                required 
              />
              <div 
                className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer" 
                onClick={togglePassword}
              >
                 {showPassword ? (
                    <FaEyeSlash className="h-5 w-5 text-gray-500 hover:text-gray-700" /> // React Icon for eye-slash
                     ) : (
                           <FaEye className="h-5 w-5 text-gray-500 hover:text-gray-700" /> // React Icon for eye
                          )}
               </div>
            <button 
              type="button" 
              className="absolute inset-y-0 right-0 pr-3 flex items-center"> 
            </button>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
          <div className="flex items-center">
            <input 
              type="checkbox" 
              id="remember" 
              className="h-4 w-4 text-[#45a837] focus:ring-[#45a837] border-gray-300 rounded" 
            />
            <label 
              htmlFor="remember" 
              className="ml-2 block text-sm text-gray-700"
            >
              Remember me
            </label>
            {
              error && <p className='text-red-600 text-sm font-medium animate-pulse'>{error}</p>
            }
          </div>
          <Link to="/forgot-password" className="text-sm text-red-600 hover:text-red-700">Forgot password?</Link>
        </div>
        <button 
          type="submit" 
          className="cursor-pointer w-full flex justify-center py-2 px-4 sm:py-3 border border-transparent rounded-lg shadow-sm text-sm sm:text-base font-medium text-white bg-[#45a837] hover:bg-[#45a837] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#45a837]"
        >
          <span>Log In</span>
        </button>
      </form>
      <p className="mt-6 text-center text-sm">
        Don't have an account?
        <Link 
          to="/register" 
          className="font-medium px-2 text-[#45a837] hover:text-[#45a837]"
        >
          Register now
        </Link>
      </p>
    </div>
  </div>
</div>

    </section>
  )
}

export default Login
