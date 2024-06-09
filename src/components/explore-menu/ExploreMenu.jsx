import React from 'react'
import './ExploreMenu.css'
import { menu_list } from '../../components/images/assets'

const ExploreMenu = ({ category, setCategory }) => {
  return (
    <div className='explore-menu flex flex-col gap-5' id='explore-menu'>
      <h1 className='font-medium'>Explore our menu</h1>
      <p className='explore-menu-text'>Choose frm a diverse menu featuring a delectable array f dishes. Our mission is to satisfy your cravings and elevate your dining experience, one delicious meal at a time.</p>
      <div className="explore-menu-list flex justify-between items-center gap-8 text-center overflow-x-scroll">
        {menu_list.map((item, index) => {
          return (
            <div onClick={() => setCategory(prev => prev === item.menu_name ? "All" : item.menu_name)} key={index} className='explore-menu-list-item cursor-pointer'>
              <img className={category === item.menu_name ? "active" : ""} src={item.menu_image} alt="" />
              <p>{item.menu_name}</p>
            </div>
          )
        })}
      </div>
      <hr />
    </div>
  )
}

export default ExploreMenu