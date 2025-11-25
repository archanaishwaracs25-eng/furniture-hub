import React from 'react'
import './navbar.css'

const navbar = () => {
  return (
    <div className='navbar'>
      <img src={assets.img1} alt="" className='img1'/>
      <ul className="navbar-menu">
        <li>home</li>
        <li>menu</li>
        <li>mobile-app</li>
        <li>contact-us</li>
      </ul>
      <div className="navbar menu">
        <img src={assets.img2} alt=""/>
        <div className="navbar img2">
            <img src={assets.img3} alt="" />
            <div className="dot"></div>
        </div>
        <button>sign in </button>
      </div>
    </div>
  )
}

export default navbar
