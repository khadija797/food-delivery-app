import React, { useContext, useState } from 'react'
import './Navbar.css'
import { assets } from '../../images/assets'
import { Link } from 'react-router-dom';
import { StoreContext } from '../../../context/StoreContext';

const Header = ({ setShowLogin }) => {

  const [menu, setMenu] = useState("menu");

  const { getTotalCartAmount } = useContext(StoreContext)

  return (
    <div className='navbar pt-5 pb-5 flex items-center justify-between'>
      <Link to='/'> <img src={assets.logo} alt="" className="logo w-36" /> </Link>

      <ul className="navbar-menu flex list-none gap-5 text-sm text-base md:text-lg xl:text-xl">
        <Link to='/' onClick={() => setMenu("home")} className={menu === "home" ? "active" : ""}>home</Link>
        <a href='#explore-menu' onClick={() => setMenu("menu")} className={menu === "menu" ? "active" : ""}>menu</a>
        <a href='#app-download' onClick={() => setMenu("mobile-app")} className={menu === "mobile-app" ? "active" : ""}>mobile-app</a>
        <a href='#footer' onClick={() => setMenu("contact-us")} className={menu === "contact-us" ? "active" : ""}>contact us</a>
      </ul>

      <div className="navbar-right flex items-center gap-10">
        <img src={assets.search_icon} alt="" />
        <div className="navbar-search-icon relative">
          <Link to='/cart'> <img src={assets.basket_icon} alt="" /> </Link>
          <div className={getTotalCartAmount() === 0 ? "" : "dot"}></div>
        </div>
        <button onClick={() => setShowLogin(true)} className='bg-transparent bg-slate-100 border border-solid border-orange-500 rounded-2xl pt-2 pb-2 pl-7 pr-7 cursor-pointer hover:bg-slate-300 transition-colors'> sign in
        </button>
      </div>
    </div>
  )
}

export default Header
