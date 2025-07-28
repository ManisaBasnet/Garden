import React, { useEffect } from 'react'
import HomePage from './pages/HomePage'
import Layout from './layouts/Layout'
// import ProductsPage from './pages/ProductsPage'
// import AddToCartPage from './pages/AddToCartPage'
import CheckOutPage from './pages/CheckOutPage'
import BlogPage from './pages/BlogPage'
import AboutContactPage from './pages/AboutContactPage'


import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import NoPage from './pages/NoPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'

import ShoppingCartPage from './pages/ShoppingCartPage'
import OrderHIstoryPage from './pages/OrderHIstoryPage'
import WishlistPage from './pages/WishlistPage'
import ProductPage from './pages/ProductPage'
import ProductDetailPage from './pages/ProductDetailPage'
import ContactPage from './pages/ContactPage'
import BlogDetailPage from './pages/BlogDetailPage'
import { ToastContainer } from 'react-toastify'



const App = () => {

  // using location for scroll to top
  const location = useLocation();

  // creating function to scroll top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);


  return (
    <>
       {/* <BrowserRouter> */}

              <Routes>
                <Route path='/' element={<Layout />} >
                  <Route index element={<HomePage />} />
                  <Route path='/login' element={<LoginPage />} />
                  <Route path='/register' element={<RegisterPage />} />
                  <Route path='/products' element={<ProductPage />} />
                  <Route path="/product/:id" element={<ProductDetailPage/>} /> 
                  {/* Dynamic route for product details */}
                  <Route path='/wishlist' element={<WishlistPage />} />
                  {/* <Route path='/add-to-cart' element={<AddToCartPage />} /> */}
                  <Route path='/shopping-cart' element={<ShoppingCartPage />} />
                  <Route path='/check-out' element={<CheckOutPage />} />
                  <Route path='/order-history' element={<OrderHIstoryPage />} />
                  <Route path='/blogs' element={<BlogPage />} />

                  <Route path='/blog/:id' element={<BlogDetailPage />} />
                  {/* <Route path='/blog_details' element={<BlogDetails />} /> */}

                  <Route path='/about-us' element={<AboutContactPage />} />
                  <Route path='/contact-us' element={<ContactPage />} />
                  <Route  path='*' element={<NoPage />} />
                </Route>  
              </Routes>
            {/* </BrowserRouter> */}
    </>
  )
}

export default App
