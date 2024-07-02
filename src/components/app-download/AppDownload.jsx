import React from 'react'
import './AppDownload.css'
import { assets } from '../images/assets'

const AppDownload = () => {
  return (
    <div className='app-download mt-32 text-center font-medium' id='app-download'>
      <p>For Better Experience Download <br /> Tomato App</p>
      <div className="app-download-platforms flex justify-center mt-10">
        <img src={assets.play_store} alt="" />
        <img src={assets.app_store} alt="" />
      </div>
    </div>
  )
}

export default AppDownload
