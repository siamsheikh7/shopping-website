import React from 'react'
import Navbar from './Component/Navbar/Navbar';
import Home from './Pages/Home';
import Footer from './Component/Footer.jsx/Footer';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Products from './Pages/Products';
import About from './Pages/About';
import Contact from './Pages/Contact';
import LogIn from './Component/LogInSignIn/LogIn';

const App = () => {
  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/products' element={<Products/>} />
      <Route path='/about' element={<About/>} />
      <Route path='/contact' element={<Contact/>} />   
      <Route path='/login' element={<LogIn/>} />     
    </Routes>
    <Footer/>
    </BrowserRouter>

    </>
  )
}

export default App