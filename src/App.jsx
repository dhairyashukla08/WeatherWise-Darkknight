import React, { useState } from 'react'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import Footer from './components/Footer'
import WeatherCard from './components/WeatherCard'

const App = () => {
  const [weatherDetails,setWeatherDetails]=useState(null);
  return (
    <div>
      <Header/>
      <SearchBar setWeatherDetails={setWeatherDetails}/>
     {weatherDetails &&
      <WeatherCard weatherDetails={weatherDetails} />}
      <Footer/>
    </div>
  )
}

export default App
