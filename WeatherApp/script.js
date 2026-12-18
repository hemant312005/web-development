let cityname=document.querySelector(".weather-city").value;
let date_time=document.querySelector(".weather-date-time")
let data=document.querySelector(".weather-data")
let forecast=document.querySelector(".weather-forecast")
let weathericon=document.querySelector(".weather-icon")
let temperature=document.querySelector(".weather-temperature")
let min=document.querySelector(".weather-min")
let max=document.querySelector(".weather-max")
async function getGeolocation(cityname)
{
 try {
 const geolocationurl=`https://api.openweathermap.org/geo/1.0/direct?q=${cityname}&limit=1&appid=50b4d5f7a158b6d43b800996ff9d0733`;
 const response=await fetch(geolocationurl);
 const data=response.json()
 let lat=data[0].lat;
 let lon=data[0].lon;
 return {lat,lon}
 } 
 catch (error) 
 {
    console.log("error at fetching longitiude and langitude")
 }
}
const getweatherdata= async()=> {
    const location=await getGeolocation(cityname)
    const weatherurl=`https://api.openweathermap.org/data/2.5/weather?lat=${location.lat}&lon=${location.lon}&appid=50b4d5f7a158b6d43b800996ff9d0733`;
    try
    {
      let response=await fetch(weatherurl)
      let data=response.json()
      temperature.innerText=data.main.temp;
      console.log(temperature.innerText=data.main.temp)
    } 
    catch (error) 
    {
        console.log(error)
    }
};
document.body.addEventListener("load",getweatherdata());