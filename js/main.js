var loader = document.querySelector('#loader')
var searchInput = document.querySelector('#searchInput')
var searchBtn = document.querySelector('#searchBtn')
var weatherRow = document.querySelector('#weatherContentRow')
var alertMsg = document.querySelector('#alertMsg')

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];


var Name
var currentData
var innerData


async function getWeatherInfo(cityName) {
    try {
        loader.classList.replace('d-none', 'd-flex')
        var response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=3ecd91781c494bb285e152220251409&days=3&q=${cityName}`)
        var data = await response.json()
        Name = data.location.name
        currentData = data.current
        nextData = data.forecast
        display()
    } catch (error) {
        alertMsg.innerHTML = `<p class="alert alert-danger">${error}</p>`
        findCurrenLocation()
    } finally {
        loader.classList.replace('d-flex', 'd-none')
    }
}


function findCurrenLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(getDataPosition);
    } else {
        alert("Geolocation is not supported by this browser.");
        getWeatherInfo('london')
    }
}

async function getDataPosition(position) {
    var lat = position.coords.latitude
    var lon = position.coords.longitude;
    var response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=3ecd91781c494bb285e152220251409&days=3&q=${lat},${lon}`)
    var data = await response.json()
    Name = data.location.name
    currentData = data.current
    nextData = data.forecast
    display()
}

findCurrenLocation()




function display() {
    let bgColors = ['mediumBgColor', 'lightBgColor']
    let currDate = new Date(currentData.last_updated)
    let currDayName = days[currDate.getDay()];
    let currDayNumber = currDate.getDate();
    let currDayMonth = months[currDate.getMonth()];
    var box = `<div class="col-12 col-lg-4  lightBgColor rounded">
                    <div class="card  text-white rounded-0">
                        <div class="card-header border-0 pb-0 shadow text-white text-opacity-75 d-flex justify-content-between">
                            <p>${currDayName}</p>
                            <p>${currDayNumber} ${currDayMonth}</p>
                        </div>
                        <div class="card-body">
                            <h5 class="card-title text-white  text-opacity-75">${Name}</h5>
                            <div class=" d-flex d-lg-block align-items-center column-gap-4">
                                <h2 class="card-text ">${currentData.temp_c}°C</h2>
                                <img src=${currentData.condition.icon} class=" w-50" alt="">
                            </div>
                            <span class="mainColor px-2 ">${currentData.condition.text}</span>
                            <div class="row pt-3 ">
                                <div class="col-4 ">
                                    <img src="images/icon-umberella@2x.png" class="w-25" alt="">
                                    <span>${Math.round(currentData.precip_mm*100)}%</span>
                                </div>
                                <div class="col-4 ">
                                    <img src="images/icon-wind@2x.png" class="w-25" alt="">
                                    <span>${currentData.wind_kph}km/h</span>
                                </div>
                                <div class="col-4">
                                    <img src="images/icon-compass@2x.png" class="w-25" alt="">
                                    <span>${currentData.wind_dir}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                `
    for (var i = 1; i < 3; i++) {
        let d = new Date(nextData.forecastday[i].date)
        let dayName = days[d.getDay()];
        box += `
        <div class="col-12 col-lg-4  ${bgColors[i-1]} rounded">
                            <div class="card h-100 text-white text-center rounded-0">
                                <div class="card-header border-0 pb-0 shadow text-white text-opacity-75 ">
                                    <p>${dayName}</p>
                                </div>
                                <div class="card-body mt-lg-5 mx-auto">
                                    <img src=${nextData.forecastday[i].day.condition.icon} class="w-75 " alt="">
                                    <h4>${nextData.forecastday[i].day.maxtemp_c}°C</h4>
                                    <p class="text-white text-opacity-75">${nextData.forecastday[i].day.mintemp_c}°</p>
                                    <span class="mainColor">${nextData.forecastday[i].day.condition.text}</span>
                                </div>
                            </div>
                        </div>`
    }
    weatherRow.innerHTML = box
}


searchInput.addEventListener('input', function(e) {
    getWeatherInfo(searchInput.value)
    alertMsg.innerHTML = ''
})
searchBtn.addEventListener('click', function(e) {
    getWeatherInfo(searchInput.value)
})