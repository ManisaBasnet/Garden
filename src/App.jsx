import React from 'react'
import HomePage from './pages/HomePage'
import Layout from './layouts/Layout'
import ProductsPage from './pages/ProductsPage'
import AddToCartPage from './pages/AddToCartPage'
import CheckOutPage from './pages/CheckOutPage'
import BookedProductPage from './pages/BookedProductPage'
import BlogPage from './pages/BlogPage'
import AboutContactPage from './pages/AboutContactPage'

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NoPage from './pages/NoPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import BlogDetails from './components/BlogDetails'

const App = () => {
  return (
    <>
       <BrowserRouter>
              <Routes>
                <Route path='/' element={<Layout />} >
                  <Route index element={<HomePage />} />
                  <Route path='/login' element={<LoginPage />} />
                  <Route path='/register' element={<RegisterPage />} />
                  <Route path='/products' element={<ProductsPage />} />
                  <Route path='/add-to-cart' element={<AddToCartPage />} />
                  <Route path='/check-out' element={<CheckOutPage />} />
                  <Route path='/booked-products' element={<BookedProductPage />} />
                  <Route path='/blogs' element={<BlogPage />} />
                  <Route path='/blog_details' element={<BlogDetails />} />
                  <Route path='/about-us' element={<AboutContactPage />} />
                  <Route  path='*' element={<NoPage />} />
                </Route>  
              </Routes>
            </BrowserRouter>
    </>
  )
}

export default App
