// import React from 'react'
// import weather_cloudy from "../assets/weather-cloudy.png";
// import "./weatherCard.css"

// const WeatherCard = ({weatherDetails}) => {
//   return (
//     <div className="weather-section">
//       <div className="weather-card">
//         <div className="weather-temp-c">
//           {weatherDetails.current.temp_c}&#176;C
//         </div>
//        <div className="weather-info">
//   <span>{weatherDetails.current.humidity}% Humidity</span>
//   <span>{weatherDetails.current.cloud}% Clouds</span>
// </div>
//         <div className="weather-place">
//           {weatherDetails.location.name},{weatherDetails.location.region} {weatherDetails.location.country}
//         </div>
//         <div className="weather-avatar">
//           <img src={weather_cloudy} alt="" />
//         </div>

//       </div>
//     </div>
//   )
// }

// export default WeatherCard



import React from 'react'
import weather_cloudy from "../assets/weather-cloudy.png";
import "./weatherCard.css"

const WeatherCard = ({weatherDetails}) => {
  return (
    <div className="weather-section">
      <div className="weather-card">
        
        <div className="card-header">
          <div className="weather-place">
            <h2>{weatherDetails.location.name}</h2>
            <p>{weatherDetails.location.region}, {weatherDetails.location.country}</p>
          </div>
          <div className="weather-avatar">
            <img src={weather_cloudy} alt="weather icon" />
          </div>
        </div>

        <div className="weather-main">
          <h1 className="weather-temp-c">
            {Math.round(weatherDetails.current.temp_c)}°
          </h1>
          <div className="weather-condition">
            {weatherDetails.current.condition.text}
          </div>
        </div>

        <div className="weather-info">
          <div className="info-box">
            <span>HUMIDITY</span>
            <p>{weatherDetails.current.humidity}%</p>
          </div>
          <div className="divider"></div>
          <div className="info-box">
            <span>CLOUDS</span>
            <p>{weatherDetails.current.cloud}%</p>
          </div>
        </div>

      </div>
    </div>
  )
}

export default WeatherCard