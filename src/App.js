import React, { useState } from 'react';
import './App.css';
import Navbar from './components/layout/navbar/Navbar';
import { Route, Routes } from 'react-router-dom';
import Home from './components/pages/home/Home';
import Cart from './components/pages/cart/Cart';
import PlaceOrder from './components/pages/placeorder/PlaceOrder';
import Footer from './components/footer/Footer';
import LoginPopup from './components/login-popup/LoginPopup';

function App() {

  const [showLogin, setShowLogin] = useState(false)

  return (
    <>
      {showLogin ? <LoginPopup setShowLogin={setShowLogin} /> : <></>}
      <div className="app">
        <Navbar setShowLogin={setShowLogin} />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/order' element={<PlaceOrder />} />
        </Routes>
      </div>
      <Footer />
    </>

  );
}

export default App;
