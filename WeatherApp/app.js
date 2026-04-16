
const API_KEY = '42fd4a7dff0adba8e8bc71d63641ad18';


const date = document.querySelector('#date');
const city = document.querySelector('#city');
const temp = document.querySelector('#temp');
const tempImage = document.querySelector('#temp-img');
const description = document.querySelector('#description');
const tempMax = document.querySelector('#temp-max');
const tempMin = document.querySelector('#temp-min');



const MONTHS = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

// We get an object of date data
let dateObj = new Date();
// we hold an array of months
let month = MONTHS[dateObj.getUTCMonth()];
// we hold the date
let day = dateObj.getUTCDate() - 1;
// we hold teh year
let year = dateObj.getUTCFullYear();

// This will display the date in the broweser
date.innerHTML = `${month} ${day}, ${year}`;
//
// const app = document.getElementById('app');

const getWeather = async () => {
    try {
        const cityName = document.getElementById('search-bar-input').value;
        // fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}
        const weatherDataFetch = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}`, {
            headers: {
                Accept: "applicaton/json"
            }
        });

        const weatherData = await weatherDataFetch.json();
        console.log(weatherData)

        city.innerHTML = `${weatherData.name}`;
        description.innerHTML = `${weatherData.weather[0].main}`;
        tempImage.innerHTML = `<img src="http://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png" />`;
        temp.innerHTML = `<h2>${Math.round(weatherData.main.temp)}&deg;C</h2>`
        tempMax.innerHTML = `${Math.round(weatherData.main.temp_max)}&deg;C`
        tempMin.innerHTML = `${Math.round(weatherData.main.temp_min)}&deg;C`




    } catch(error) {
        console.log("Unable to get weather for city")
    }
}
