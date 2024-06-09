import React from 'react'
import './Header.css'

const Header = () => {
  return (
    <div className='header'>
      <div className="header-contents absolute flex flex-col items-start max-w-1/2 gap-4 left-16">
        <h2 className='font-medium text-white'>Order your favourite food here</h2>
        <p className='text-white font-normal'>Choose from a diverse menu featuring a delectable array of dishes crafted with the finest ingredients and satisfy you cravings and elevate your dining experience, one delicious meal at a time.</p>
        <button className='border-none font-normal bg-white border border border-solid rounded-2xl pt-2 pb-2 pl-7 pr-7 cursor-pointer'>View Menu</button>
      </div>
    </div>
  )
}

export default Header
