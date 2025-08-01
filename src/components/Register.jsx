
// import React, { useState } from 'react';
// import { toast, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css'; // Don't forget to import the CSS for react-toastify

// // Import icons from react-icons
// import { FaEye, FaEyeSlash } from 'react-icons/fa'; 
// import { Link } from 'react-router-dom';
// import Video_Card from './home-page/Video_Card';

// const Register = () => {
//     const [showPassword, setShowPassword] = useState(false);

//     const togglePassword = () => setShowPassword(!showPassword);

//     // creating state for register form
//     const [formData, setFormData] = useState({
//         username: "",
//         email: "",
//         password: "",
//         confirm_password: ""
//     });

//     // state for error
//     const [error, setError] = useState("");

//     // funciton to register form submission
//     const handleRegisterFormSubmit = (e) => {
//         e.preventDefault(); // to avoid reload
// //
//         // Clear previous error message
//         setError(""); 

//         // client-side validation
//         if (formData.password.length < 8) { // Updated to 8 as per regex
//             setError("Password must be at least 8 characters long.");
//             return;
//         }

//         // checking entered password and confirm_password of user
//         if (formData.password !== formData.confirm_password) {
//             setError("Passwords do not match.");
//             toast.error("Passwords do not match", {
//                 position: "top-center",
//                 autoClose: 5000,
//                 hideProgressBar: false,
//                 closeOnClick: false,
//                 pauseOnHover: true,
//                 draggable: true,
//                 progress: undefined,
//                 theme: "light",
//             });
//             return; // exit the function
//         }

//         // regex for input fields validation
//         const usernameRegex = /^[a-zA-Z0-9._-]{3,20}$/;
//         const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//         const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+}{"':;?/>.<,])(?!.*\s).{8,}$/;

//         // verifying regex
//         // for username
//         if (!usernameRegex.test(formData.username)) {
//             setError("Username must be 3-20 characters long and can only contain letters, numbers, dots, underscores, or hyphens.");
//             return;
//         }

//         // for email
//         if (!emailRegex.test(formData.email)) {
//             setError("Please enter a valid email address (e.g., example@domain.com).");
//             return;
//         }

//         // for password
//         if (!passwordRegex.test(formData.password)) {
//             setError("Password must be at least 8 characters long and include uppercase, lowercase, numbers, and special characters.");
//             return;
//         }

//         // If all checks pass, clear any existing error and proceed
//         setError("");

//         // react toast
//         toast.success('Thank you! User registered successfully', {
//             position: "top-center",
//             autoClose: 1000,
//             hideProgressBar: false,
//             closeOnClick: false,
//             pauseOnHover: true,
//             draggable: true,
//             progress: undefined,
//             theme: "dark",
//         });

//         console.log("Registered Form submitted");
//         console.log(formData);

//         // resetting the form data
//         setFormData({
//              username: "",
//             email: "",
//             password: "",
//             confirm_password: ""
//         })
//     };

//     // function to handle input change 
//     const handleInputChange = (e) => {
//         const { name, value } = e.target; // getting the value typed in form 
//         setFormData((prevData) => ({
//             ...prevData, // adding all the previous form data
//             [name]: value
//         }));
//     };

//     return (
//         <div>
//             <ToastContainer />
//             <div className="flex h-screen items-center justify-center px-4 sm:px-6 lg:px-8 bg-gray-100"> {/* Added a background color */}
//                 <div className="w-full max-w-md space-y-8">
//                     <div className="bg-white shadow-xl rounded-lg p-8 border border-gray-200"> {/* Enhanced shadow and border */}

//                         <h2 className="my-3 text-center text-4xl font-extrabold tracking-tight text-gray-900"> {/* Larger and bolder title */}
//                             Create an account 
//                         </h2>

//                         {/* register form */}
//                         <form
//                             onSubmit={handleRegisterFormSubmit}
//                             className="space-y-6"
//                         >
//                             <div>
//                                 <label
//                                     htmlFor="username"
//                                     className="block text-sm font-semibold text-gray-700 mb-1" // Bolder label
//                                 >
//                                     Username
//                                 </label>
//                                 <div className="mt-1">
//                                     <input
//                                         value={formData.username}
//                                         onChange={handleInputChange}
//                                         id="username"
//                                         name="username"
//                                         type="text" // Changed to type="text" for username
//                                         autoComplete="username" // Added autocomplete
//                                         required
//                                         className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150 ease-in-out" // Modernized input style
//                                     />
//                                 </div>
//                             </div>

//                             <div>
//                                 <label
//                                     htmlFor="email"
//                                     className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
//                                 <div className="mt-1">
//                                     <input
//                                         value={formData.email}
//                                         onChange={handleInputChange}
//                                         id='email'
//                                         name="email"
//                                         type="email"
//                                         autoComplete="email" // Added autocomplete
//                                         required
//                                         className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150 ease-in-out"
//                                     />
//                                 </div>
//                             </div>

//                             <div>
//                                 <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-1"
//                                 >
//                                     Password
//                                 </label>
//                                 <div className="mt-1 relative rounded-md shadow-sm"> {/* Added relative for icon positioning */}
//                                     <input
//                                         value={formData.password}
//                                         onChange={handleInputChange}
//                                         id='password'
//                                         name="password"
//                                         type={showPassword ? "text" : "password"}
//                                         //  /* Dynamic type based on showPassword state */
//                                         autoComplete="new-password" // Added autocomplete
//                                         required
//                                         className="appearance-none block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm pr-10 transition duration-150 ease-in-out" // Added pr-10 for icon space
//                                     />
//                                     <div className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer" onClick={togglePassword}>
//                                         {showPassword ? (
//                                             <FaEyeSlash className="h-5 w-5 text-gray-500 hover:text-gray-700" /> // React Icon for eye-slash
//                                         ) : (
//                                             <FaEye className="h-5 w-5 text-gray-500 hover:text-gray-700" /> // React Icon for eye
//                                         )}
//                                     </div>
//                                 </div>
//                             </div>

//                             <div>
//                                 <label htmlFor="confirm_password" className="block text-sm font-semibold text-gray-700 mb-1">Confirm Password</label>
//                                 <div className="mt-1">
//                                     <input
//                                         value={formData.confirm_password}
//                                         onChange={handleInputChange}
//                                         id='confirm_password'
//                                         name="confirm_password"
//                                         type={showPassword ? "text" : "password"} 
//                                         autoComplete="new-password" // Added autocomplete
//                                         required
//                                         className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150 ease-in-out"
//                                     />
//                                 </div>
//                             </div>

//                             {/* showing error if occurs */}
//                             {
//                                 error && <p className='text-red-600 text-sm font-medium animate-pulse'>{error}</p> // More prominent error
//                             }

//                             <div>
//                                 <button
//                                     type="submit"
//                                     className="cursor-pointer group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-[#45a837] hover:bg-[#45a837] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#45a837] transition duration-200 ease-in-out transform hover:scale-105" // More engaging button style
//                                 >
//                                     Register Account
//                                 </button> 
//                             </div>
//                         </form>
//                          <p className="mt-6 text-center text-sm">
//                                 Already have an account?
//                                 <Link 
//                                   to="/login" 
//                                   className="font-medium px-2 text-[#45a837] hover:text-[#45a837]"
//                                 >
//                                   Login now
//                                 </Link>
//                               </p>
//                     </div>
//                 </div>

// {/* next section for autoplay video */}
//                 <Video_Card />
//             </div>
//         </div>
//     );
// };

// export default Register;


import React, { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Video_Card from './home-page/Video_Card';

const Register = () => {
    const [showPassword, setShowPassword] = useState(false);
    const togglePassword = () => setShowPassword(!showPassword);

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        confirm_password: ""
    });

    const [error, setError] = useState("");

    const handleRegisterFormSubmit = (e) => {
        e.preventDefault();
        setError("");

        if (formData.password.length < 8) {
            setError("Password must be at least 8 characters long.");
            return;
        }

        if (formData.password !== formData.confirm_password) {
            setError("Passwords do not match.");
            toast.error("Passwords do not match", {
                position: "top-center",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
            });
            return;
        }

        const usernameRegex = /^[a-zA-Z0-9._-]{3,20}$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+}{"':;?/>.<,])(?!.*\s).{8,}$/;

        if (!usernameRegex.test(formData.username)) {
            setError("Username must be 3-20 characters long and can only contain letters, numbers, dots, underscores, or hyphens.");
            return;
        }

        if (!emailRegex.test(formData.email)) {
            setError("Please enter a valid email address (e.g., example@domain.com).");
            return;
        }

        if (!passwordRegex.test(formData.password)) {
            setError("Password must be at least 8 characters long and include uppercase, lowercase, numbers, and special characters.");
            return;
        }

        setError("");

        toast.success('Thank you! User registered successfully', {
            position: "top-center",
            autoClose: 1000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });

        console.log("Registered Form submitted");
        console.log(formData);

        setFormData({
            username: "",
            email: "",
            password: "",
            confirm_password: ""
        });
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    };

    return (
        <div>
            <ToastContainer />
            {/* Main container for the registration page, using flexbox for layout */}
            <div className="flex h-screen px-25 bg-gray-100">
                {/* Form Section - visible on all screen sizes */}
                <div className="w-full  max-w-md mx-auto my-auto lg:my-0 lg:mx-0 space-y-8 flex items-center justify-center p-4 sm:p-6 lg:p-8">
                    <div className="bg-white shadow-xl rounded-lg p-8 border border-gray-200 w-full">
                        <h2 className="my-3 text-center text-4xl font-extrabold tracking-tight text-gray-900">
                            Create an account
                        </h2>

                        <form
                            onSubmit={handleRegisterFormSubmit}
                            className="space-y-6"
                        >
                            <div>
                                <label
                                    htmlFor="username"
                                    className="block text-sm font-semibold text-gray-700 mb-1"
                                >
                                    Username
                                </label>
                                <div className="mt-1">
                                    <input
                                        value={formData.username}
                                        onChange={handleInputChange}
                                        id="username"
                                        name="username"
                                        type="text"
                                        autoComplete="username"
                                        required
                                        className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150 ease-in-out"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="email"
                                    className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
                                <div className="mt-1">
                                    <input
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        id='email'
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        required
                                        className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150 ease-in-out"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-1">
                                    Password
                                </label>
                                <div className="mt-1 relative rounded-md shadow-sm">
                                    <input
                                        value={formData.password}
                                        onChange={handleInputChange}
                                        id='password'
                                        name="password"
                                        type={showPassword ? "text" : "password"}
                                        autoComplete="new-password"
                                        required
                                        className="appearance-none block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm pr-10 transition duration-150 ease-in-out"
                                    />
                                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer" onClick={togglePassword}>
                                        {showPassword ? (
                                            <FaEyeSlash className="h-5 w-5 text-gray-500 hover:text-gray-700" />
                                        ) : (
                                            <FaEye className="h-5 w-5 text-gray-500 hover:text-gray-700" />
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label htmlFor="confirm_password" className="block text-sm font-semibold text-gray-700 mb-1">Confirm Password</label>
                                <div className="mt-1">
                                    <input
                                        value={formData.confirm_password}
                                        onChange={handleInputChange}
                                        id='confirm_password'
                                        name="confirm_password"
                                        type={showPassword ? "text" : "password"}
                                        autoComplete="new-password"
                                        required
                                        className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150 ease-in-out"
                                    />
                                </div>
                            </div>

                            {
                                error && <p className='text-red-600 text-sm font-medium animate-pulse'>{error}</p>
                            }

                            <div>
                                <button
                                    type="submit"
                                    className="cursor-pointer group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-[#45a837] hover:bg-[#45a837] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#45a837] transition duration-200 ease-in-out transform hover:scale-105"
                                >
                                    Register Account
                                </button>
                            </div>
                        </form>
                        <p className="mt-6 text-center text-sm">
                            Already have an account?
                            <Link
                                to="/login"
                                className="font-medium px-2 text-[#45a837] hover:text-[#45a837]"
                            >
                                Login now
                            </Link>
                        </p>
                    </div>
                </div>

                {/* Video Card Section - Only visible on large screens */}
                <Video_Card />
            </div>
        </div>
    );
};

export default Register;

