import React from 'react';
import './App.css';
import Navbar from './components/layout/navbar/Navbar';
import { Route, Routes } from 'react-router-dom';
import Home from './components/pages/home/Home';
import Cart from './components/pages/cart/Cart';
import PlaceOrder from './components/pages/placeorder/PlaceOrder';

function App() {
  return (
    <div className="app">
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/placeorder' element={<PlaceOrder />} />


      </Routes>
    </div>
  );
}

export default App;
