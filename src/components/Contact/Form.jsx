import { useState, useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import emailjs from "@emailjs/browser";
import SideInfo from "./SideInfo";
import Map from "./Map";

const ContactForm = () => {
  const formRef = useRef();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    address: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let cleanedValue = value.trimStart();

    if (name === "firstName" || name === "lastName") {
      cleanedValue = cleanedValue.replace(/[^a-zA-Z\s]/g, "");
      cleanedValue = cleanedValue
        .toLowerCase()
        .replace(/\b\w/g, (char) => char.toUpperCase());
    }

    setFormData((prev) => ({
      ...prev,
      [name]: cleanedValue,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const phoneRegex = /^\+?[0-9]{7,15}$/;
    const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    const nameRegex = /^[A-Za-z\s]+$/;

    if (!nameRegex.test(formData.firstName) || !nameRegex.test(formData.lastName)) {
      alert("First and Last name must contain only letters and spaces.");
      setLoading(false);
      return;
    }

    if (!phoneRegex.test(formData.phone)) {
      toast.error("Please enter a valid phone number");
      setLoading(false);
      return;
    }
    

    <ToastContainer
    position="top-right"
    autoClose={3000}
    hideProgressBar={false}
    newestOnTop={false}
    closeOnClick
    pauseOnHover
    draggable
  />

    

    if (!emailRegex.test(formData.email)) {
      alert("Please enter a valid email address.");
      setLoading(false);
      return;
    }

   

    emailjs
      .sendForm(
        "service_3730mby",
        "template_2di7bzh",
        formRef.current,
        "YAF7bhG8wh-1yGVRK"
      )
      .then(() => {
        toast.success("Message sent successfully!");
        setFormData({
          firstName: "",
          lastName: "",
          phone: "",
          address: "",
          email: "",
          message: "",
        });
        setLoading(false);
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);
        toast.error("Failed to send message.");
        setLoading(false);
      });
  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100  px-4">
     <ToastContainer position="top-right" autoClose={3000} />
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">

         
          
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <SideInfo/>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-[#45a837] mb-2">Send us a Message</h2>
                <p className="text-gray-600 text-lg ">Fill out the form below and we'll get back to you.</p>
              </div>

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block  font-medium text-gray-700 mb-2">First Name</label>
                    <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} required placeholder="Enter your first name" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#45a837] outline-none" />
                  </div>
                  <div>
                    <label className="block \ font-medium text-gray-700 mb-2">Last Name</label>
                    <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} required placeholder="Enter your last name" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#45a837] outline-none" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-medium text-gray-700 mb-2">Phone Number</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required placeholder="+12345678901" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#45a837] outline-none" />
                  </div>
                  <div>
                    <label className="block  font-medium text-gray-700 mb-2">Address</label>
                    <input type="text" name="address" value={formData.address} onChange={handleInputChange} required placeholder="Your address" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#45a837] outline-none" />
                  </div>
                </div>

                <div>
                  <label className="block  font-medium text-gray-700 mb-2">Email Address</label>
                  <input type="email" name="email" value={formData.email} onChange={handleInputChange} required placeholder="you@example.com" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#45a837] outline-none" />
                </div>

                <div>
                  <label className="block  font-medium text-gray-700 mb-2">Message</label>
                  <textarea name="message" value={formData.message} onChange={handleInputChange} required rows={4} placeholder="Tell us how we can help..." className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#45a837] outline-none resize-none" />
                </div>

                <div className="flex justify-between items-center pt-4">
                  <p className=" text-gray-500 ">We'll be in touch soon!</p>
                  <button type="submit" disabled={loading} className={`flex items-center gap-2 bg-[#45a837] hover:bg-[#44a837e0] duration-500 cursor-pointer text-white font-semibold py-3 px-8 rounded-lg shadow-lg transition ${loading ? "opacity-70 cursor-not-allowed" : ""}`}>
                    {loading && (
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                    )}
                    {loading ? "Sending..." : "Send Message"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

         <Map/>
        
      </div>
    </div>
  );
};

export default ContactForm;
