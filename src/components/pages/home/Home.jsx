import React, { useState } from 'react'
import './Home.css'
import Header from '../../header/Header'
import ExploreMenu from '../../explore-menu/ExploreMenu'
import FoodDisplay from '../../food-display/FoodDisplay'

const Home = () => {

  const [category, setCategory] = useState("All");

  return (
    <div>
      <Header />
      <ExploreMenu category={category} setCategory={setCategory} />
      <FoodDisplay category={category} />
    </div>
  )
}

export default Home
