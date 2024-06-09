import React, { useState } from 'react'
import './Navbar.css'
import { assets } from '../../images/assets'

const Header = () => {

  const [menu, setMenu] = useState("menu");

  return (
    <div className='navbar pt-5 pb-5 flex items-center justify-between'>
      <img src={assets.logo} alt="" className="logo w-36" />

      <ul className="navbar-menu flex list-none gap-5 text-sm text-base md:text-lg xl:text-xl">
        <li onClick={() => setMenu("home")} className={menu === "home" ? "active" : ""}>home</li>
        <li onClick={() => setMenu("menu")} className={menu === "menu" ? "active" : ""}>menu</li>
        <li onClick={() => setMenu("mobile-app")} className={menu === "mobile-app" ? "active" : ""}>mobile-app</li>
        <li onClick={() => setMenu("contact-us")} className={menu === "contact-us" ? "active" : ""}>contact us</li>
      </ul>

      <div className="navbar-right flex items-center gap-10">
        <img src={assets.search_icon} alt="" />
        <div className="navbar-search-icon relative">
          <img src={assets.basket_icon} alt="" />
          <div className="dot absolute min-w-2 min-h-2 bg-orange-500 border -top-0.5 -right-2"></div>
        </div>
        <button className='bg-transparent bg-slate-100 border border-solid border-orange-500 rounded-2xl pt-2 pb-2 pl-7 pr-7 cursor-pointer hover:bg-slate-300 transition-colors'> sign in
        </button>
      </div>
    </div>
  )
}

export default Header
