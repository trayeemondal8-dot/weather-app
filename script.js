const apiKey = "df8df4f3c0137b2eb740035f808a0215";


const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");


const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");

const loading = document.getElementById("loading");

const date = document.getElementById("date");
const time = document.getElementById("time");
const historyList = document.getElementById("historyList");
const locationBtn = document.getElementById("locationBtn");


searchBtn.addEventListener("click", () => {

    getWeather(cityInput.value);

});
locationBtn.addEventListener("click", () => {

    navigator.geolocation.getCurrentPosition((position)=>{


        const lat = position.coords.latitude;

        const lon = position.coords.longitude;


        getWeatherByLocation(lat, lon);


    });


});



async function getWeather(city) {


    if(city === ""){

        alert("Please enter a city name");
        return;

    }



    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;



    try{

        loading.style.display = "block";


        const response = await fetch(url);



        if(!response.ok){

            throw new Error("City not found");

        }



        const data = await response.json();


        loading.style.display = "none";
        saveSearch(city);



        cityName.innerHTML = data.name;

        temperature.innerHTML =
        Math.round(data.main.temp) + "°C";


        description.innerHTML =
        data.weather[0].description;


        humidity.innerHTML =
        "Humidity : " + data.main.humidity + "%";


        wind.innerHTML =
        "Wind : " + data.wind.speed + " km/h";



        weatherIcon.src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;



        // Background change according to weather

        const weatherCondition = data.weather[0].main;



        if(weatherCondition === "Rain"){

            document.body.style.background =
            "linear-gradient(135deg,#4facfe,#005bea)";

        }


        else if(weatherCondition === "Clear"){

            document.body.style.background =
            "linear-gradient(135deg,#f7971e,#ffd200)";

        }


        else if(weatherCondition === "Clouds"){

            document.body.style.background =
            "linear-gradient(135deg,#bdc3c7,#2c3e50)";

        }


        else{

            document.body.style.background =
            "linear-gradient(135deg,#4facfe,#00f2fe)";

        }


    }



    catch(error){

        loading.style.display = "none";

        alert(error.message);

    }


}





// Date and Time

function updateDateTime(){


    const now = new Date();


    const currentDate = now.toDateString();


    const currentTime = now.toLocaleTimeString();



    date.innerHTML = currentDate;

    time.innerHTML = currentTime;


}



updateDateTime();


setInterval(updateDateTime,1000);
// Save Search History

function saveSearch(city){

    let searches = JSON.parse(localStorage.getItem("cities")) || [];


    if(!searches.includes(city)){

        searches.push(city);

    }


    localStorage.setItem("cities", JSON.stringify(searches));


    displayHistory();

}




// Display Search History

function displayHistory(){

    let searches = JSON.parse(localStorage.getItem("cities")) || [];


    historyList.innerHTML = "";


    searches.forEach((city)=>{


        let li = document.createElement("li");


        li.innerHTML = city;


        li.addEventListener("click",()=>{

            getWeather(city);

        });


        historyList.appendChild(li);


    });

}



displayHistory();
async function getWeatherByLocation(lat, lon){


    const url =
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;



    try{


        loading.style.display = "block";


        const response = await fetch(url);


        const data = await response.json();


        loading.style.display = "none";



        cityName.innerHTML = data.name;


        temperature.innerHTML =
        Math.round(data.main.temp) + "°C";


        description.innerHTML =
        data.weather[0].description;


        humidity.innerHTML =
        "Humidity : " + data.main.humidity + "%";


        wind.innerHTML =
        "Wind : " + data.wind.speed + " km/h";



        weatherIcon.src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;



    }


    catch(error){

        loading.style.display = "none";

        alert("Unable to get location weather");

    }


}