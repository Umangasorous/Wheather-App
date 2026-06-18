const api = "https://api.openweathermap.org/data/2.5/weather?q={city name}&appid=c21b9bbbe02742bcb6a4865902fdee4b"
const inputvalue = document.querySelector(".input")
const windspeed = document.querySelector(".windspeed")
const pressure = document.querySelector(".pressure")
const humidity = document.querySelector(".humidity")
const descrip = document.querySelector(".desc")
const temperature = document.querySelector(".temp")
function input(e){
e.preventDefault();
 const word = document.querySelector("#inputvalue").value
 console.log(word);
 fetch(`https://api.openweathermap.org/data/2.5/weather?q=${word}&appid=c21b9bbbe02742bcb6a4865902fdee4b`)
 .then((res) => 
     {return res.json()
     }).then((data) =>{
        console.log(data);  
        var desc = data.weather[0].description
        var temp = data.main.temp
        var pre = data.main.pressure
        var humid = data.main.humidity
        var windspd = data.wind.speed
     descrip.innerHTML = `🌤 Description : ${desc}`;
temperature.innerHTML = `🌡 Temperature : ${temp}`;
windspeed.innerHTML = `💨 Wind Speed : ${windspd}`;
pressure.innerHTML = `📊 Pressure : ${pre}`;
humidity.innerHTML = `💧 Humidity : ${humid}`;
     })
    }
inputvalue.addEventListener('submit',input)