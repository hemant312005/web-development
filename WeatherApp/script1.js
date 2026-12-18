let API_KEY="50b4d5f7a158b6d43b800996ff9d0733";
async function getweather()
{
 const city=document.getElementById("city").value.trim();
 const Location=await getGeolocation(city);
 const API_URL = `https://api.openweathermap.org/data/2.5/weather?lat=${Location.lat}&lon=${Location.lon}&appid=${API_KEY}`;
console.log("hello this ")
console.log("this was that")
 console.log(API_URL)
  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    document.getElementById("temp").innerText = `${data.main.temp - 273.14}℃`;
    document.getElementById("weatherIcon").src =
      `https://openweathermap.org/payload/api/media/file/${data.weather[0].icon}.png`;
  } catch (error) {
    console.log(error.message);
  }
}
async function getGeolocation(city)
{
 const APIurl=`https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${API_KEY}`;
 try{
     const response=await fetch(APIurl);
     const data= await response.json();
     const lat = data[0].lat;
     const lon = data[0].lon;
     console.log(APIurl);
    return { lat, lon };
 }
 catch(error){
console.log(error.message)
 }
}