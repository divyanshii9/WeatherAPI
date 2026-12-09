let api="af736dadd324ecdf6b63c08b51bd26d5";
// Live Date & Time
function updateClock() {
    let now = new Date();
    document.getElementById("clock").innerHTML =
        now.toLocaleDateString() + "<br>" +
        now.toLocaleTimeString();
}
updateClock();
setInterval(updateClock, 1000);


// Search Weather
function data() {
    let c = document.getElementById("city").value;
    if (c == "") {
        document.getElementById("output").innerHTML =
            "<h3>Please enter a city.</h3>";
        return;
    }
    document.getElementById("output").innerHTML =
        "<h3>Loading...</h3>";
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${c}&appid=${api}&units=metric`)
        .then(response => {
            if (!response.ok) {
                throw new Error("City not found");
            }
            return response.json();
        })
        .then(data => {
            document.getElementById("output").innerHTML =
                `<div class="card">
                    <center>
                        <h2>${data.name}, ${data.sys.country}</h2>
                        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
                        <h1>${data.main.temp} °C</h1>
                        <h3>${data.weather[0].main}</h3>
                    </center>

                    <div class="grid">

                        <div class="box">
                            <span>Feels Like</span>
                            <p>${data.main.feels_like} °C</p>
                        </div>

                        <div class="box">
                            <span>Description</span>
                            <p>${data.weather[0].description}</p>
                        </div>

                        <div class="box">
                            <span>Humidity</span>
                            <p>${data.main.humidity}%</p>
                        </div>

                        <div class="box">
                            <span>Wind Speed</span>
                            <p>${data.wind.speed} m/s</p>
                        </div>

                        <div class="box">
                            <span>Wind Direction</span>
                            <p>${data.wind.deg}°</p>
                        </div>

                        <div class="box">
                            <span>Pressure</span>
                            <p>${data.main.pressure} hPa</p>
                        </div>

                        <div class="box">
                            <span>Visibility</span>
                            <p>${data.visibility / 1000} km</p>
                        </div>

                        <div class="box">
                            <span>Cloudiness</span>
                            <p>${data.clouds.all}%</p>
                        </div>

                        <div class="box">
                            <span>Maximum Temp</span>
                            <p>${data.main.temp_max} °C</p>
                        </div>

                        <div class="box">
                            <span>Minimum Temp</span>
                            <p>${data.main.temp_min} °C</p>
                        </div>

                        <div class="box">
                            <span>Latitude</span>
                            <p>${data.coord.lat}</p>
                        </div>

                        <div class="box">
                            <span>Longitude</span>
                            <p>${data.coord.lon}</p>
                        </div>

                        <div class="box">
                            <span>Sunrise</span>
                            <p>${new Date(data.sys.sunrise * 1000).toLocaleTimeString()}</p>
                        </div>

                        <div class="box">
                            <span>Sunset</span>
                            <p>${new Date(data.sys.sunset * 1000).toLocaleTimeString()}</p>
                        </div>

                        <div class="box">
                            <span>Sea Level</span>
                            <p>${data.main.sea_level ?? "Not Available"}</p>
                        </div>

                        <div class="box">
                            <span>Ground Level</span>
                            <p>${data.main.grnd_level ?? "Not Available"}</p>
                        </div>

                    </div>

                </div>`;

        })
        .catch(error => {
            document.getElementById("output").innerHTML =
                "<h2>City not found.</h2>";
        });

}


// Autocomplete
const city = document.getElementById("city");
city.addEventListener("input", autocomplete);
function autocomplete() {
    let text = document.getElementById("city").value;
    if (text == "") {
        document.getElementById("suggestions").innerHTML = "";
        return;
    }
    fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${text}&limit=5&appid=${api}`)
        .then(response => response.json())
        .then(data => {
            let output = "";
            for (let city of data) {
                output +=
                    `<div class="item"
                    onclick="selectCity('${city.name}')">
                    ${city.name}, ${city.country}
                    </div>`;
            }
            document.getElementById("suggestions").innerHTML = output;
        });

}

// Select Suggestion
function selectCity(name) {
    document.getElementById("city").value = name;
    document.getElementById("suggestions").innerHTML = "";
}


// Search Button
const d = document.getElementById("d");
d.addEventListener("click", data);