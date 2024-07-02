import React, { useContext } from 'react'
import './FoodItem.css'
import { assets } from '../images/assets'
import { StoreContext } from '../../context/StoreContext'

const FoodItem = ({ id, name, price, description, image }) => {

  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext);

  return (

    <div className="food-item  w-full m-auto border rounded-2xl">
      <div className="food-item-img-container relative">
        <img className='food-item-image' src={image} alt="" />

        {!cartItems[id]
          ? <img className='add w-9 absolute bottom-4 right-4 cursor-pointer border rounded-full' onClick={() => addToCart(id)} src={assets.add_icon_white} alt="" />
          : <div className='food-item-counter flex items-center gap-3 p-1 absolute bottom-4 right-4 rounded-full bg-white'>
            <img onClick={() => removeFromCart(id)} src={assets.remove_icon_red} alt="" />
            <p>{cartItems[id]}</p>
            <img onClick={() => addToCart(id)} src={assets.add_icon_green} alt="" />
          </div>
        }

      </div>
      <div className="food-item-info">
        <div className="food-item-name-rating flex content-between items-center mb-3">
          <p className='font-medium'>{name}</p>
          <img src={assets.rating_starts} alt="" />
        </div>
        <p className="food-item-desc">
          {description}
        </p>
        <p className="food-item-price">
          ${price}
        </p>
      </div>
    </div>
  )
}

export default FoodItem
