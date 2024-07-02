import React from 'react'
import './Footer.css'
import { assets } from '../images/assets'


const Footer = () => {
  return (
    <div className='footer flex flex-col items-center gap-7 pt-20 mt-24' id='footer'>
      <div className="footer-content w-full gap-20">
        <div className="footer-content-left flex flex-col items-start gap-6">
          <img src={assets.logo} alt="" />
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Voluptatem dolorem corporis doloremque possimus quod libero rem iusto mollitia quidem expedita.</p>
          <div className="footer-social-icons flex flex-row w-10 mr-1 gap-2">
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
            <img src={assets.linkedin_icon} alt="" />
          </div>
        </div>
        <div className="footer-content-center flex flex-col items-start gap-6">
          <h2 className='text-white font-medium'>COMPANY</h2>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div className="footer-content-right flex flex-col items-start gap-6">
          <h2 className='text-white font-medium'>GET IN TOUCH</h2>
          <ul>
            <li>+1-212-456-7898</li>
            <li>contact@tomato.com</li>
          </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">
        Copyright 2024 Tomato.com - All Right Reserved.
      </p>
    </div>
  )
}

export default Footer
