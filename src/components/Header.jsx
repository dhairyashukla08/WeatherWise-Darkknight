import React from 'react'
import "./Header.css"

const Header = () => {
  return (
    <header className='header'>
      <div className="header-content">
        <h1 className="logo-text">
          WeatherWise
        </h1>
        <div className="header-status-line"></div>
      </div>
    </header>
  )
}

export default Header