import React,{useEffect, useState} from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NavBar from './Components/NavBar'
import Home from './Pages/Home'
import Product from './Pages/Product'
import ProductDetails from "./Pages/ProductDetails.jsx";
import NotFound from './Pages/NotFound'

export default function App() {
  return (
    <div>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Product />} />
          <Route path="/productDetails/:id" element={<ProductDetails />} />
          <Route path="/*" element={<NotFound />} />
        </Routes>

      </BrowserRouter>


    </div>
  )
}
