async function fetchData(cityName) {
    try {
        const apiKey = "90b63dff2607b9d8ceae53f14d718752"
        const city = cityName
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`

        let response = await fetch(url)
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`)
        }
        let data = await response.json()
        displayWeatherData(data)
        
    } catch (error) {
        console.error("Error fetching weather data:", error)
    }
}



let SearchTab = document.getElementById("citySearch")
SearchTab.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        const cityName = this.value.trim().toLowerCase()
        if (cityName) {
            fetchData(cityName)
            this.value = ""
        }
    }
})
fetchData("pakistan")


function displayWeatherData(data) {
    document.querySelector("#CityImage h1").textContent = data.name
    document.querySelector("#temp h1").innerHTML = `${Math.round(data.main.temp)}<sup>&deg;C</sup>`
    document.querySelector("#condition h1").textContent = data.weather[0].description
    document.querySelector("#rain h1").innerHTML = `Rain-${data.main.humidity}%`
    let DayAndTime = getDayAndTimeSeparate(data)
    document.querySelector("#Right #h1").innerHTML = `${DayAndTime.day} , ${DayAndTime.time}`
    document.querySelector("#Humidity p ").textContent = `${data.main.humidity} %`
    document.querySelector("#Pressure p ").textContent = `${data.main.pressure} hPa`
    document.querySelector("#SeaLevel p ").textContent = `${data.main.sea_level} hPa`
    document.querySelector("#windSpeed p ").textContent =  `${data.wind.speed} m/s`
    document.querySelector("#windDirection p ").textContent = `${data.wind.deg} degrees`
    document.querySelector("#Gust p ").textContent = `${data.wind.gust} m/s`
}

function getDayAndTimeSeparate(data) {
    const now = new Date();
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    const localDate = new Date(utc + (data.timezone * 1000));
    
    return {
        day: localDate.toLocaleDateString('en-US', { weekday: 'long' }),
        time: localDate.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: false 
        })
    }
}