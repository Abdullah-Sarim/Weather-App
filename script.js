import { API_KEY, API_URL } from "./config.js";

const apiKey = API_KEY;
const apiUrl = API_URL;
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search Button"); 
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city){
  const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

  if(response.status == 400 ){
    document.querySelector(".error").style.display = "block";
    document.querySelector(".weather").style.display = "None";
  }else{
    var data = await response.json();

  console.log(data);
  document.querySelector(".city").innerHTML=data.name;
  document.querySelector(".country").innerHTML=`(${data.sys.country})`;
  document.querySelector(".temp").innerHTML=Math.round(data.main.temp) + "°C";
  document.querySelector(".humidity").innerHTML=data.main.humidity + "%";
  document.querySelector(".wind").innerHTML=data.wind.speed + "m/s";

  if(data.weather[0].main == "Clear"){
    weatherIcon.src = "images/clear.png";
  }else if(data.weather[0].main == "Clouds"){
    weatherIcon.src = "images/clouds.png";
  }else if(data.weather[0].main == "Rain"){
    weatherIcon.src = "images/rain.png";
  }else if(data.weather[0].main == "Drizzle"){
    weatherIcon.src = "images/drizzle.png";
  }else if(data.weather[0].main == "Mist"){
    weatherIcon.src = "images/mist.png";
  }

   document.querySelector(".weather").style.display = "block";
   document.querySelector(".error").style.display = "none";

// Timestamps
const sunrise = data.sys.sunrise;
const sunset = data.sys.sunset;

// Convert to readable time
const sunriseTime = new Date(sunrise * 1000).toLocaleString();
const sunsetTime = new Date(sunset * 1000).toLocaleString();

console.log(`Sunrise: ${sunriseTime}`);
console.log(`Sunset: ${sunsetTime}`);

document.querySelector(".sunrise").innerHTML = `Sunrise: ${sunriseTime}`;
document.querySelector(".sunset").innerHTML=`Sunset: ${sunsetTime}`;


  }

}

searchBtn.addEventListener("click", ()=>{
  checkWeather(searchBox.value);
}
)