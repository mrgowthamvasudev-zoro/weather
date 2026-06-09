async function getWeather() {

    let city = document.getElementById("city").value;

    if(city === "") {
        alert("Enter city name");
        return;
    }

    try {

        let url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=YOUR_API_KEY&units=metric`;

        let response = await fetch(url);

        let data = await response.json();

        if(data.cod == "404") {
            document.getElementById("result").innerHTML =
            "City not found";
            return;
        }

        document.getElementById("result").innerHTML =
        `
        City : ${data.name}<br>
        Temperature : ${data.main.temp}°C<br>
        Weather : ${data.weather[0].description}
        `;

    } catch(error) {

        document.getElementById("result").innerHTML =
        "Unable to fetch weather data";

    }
}