
async function getWeather(){
    const baseEndpoint ="https://api.open-meteo.com/v1/forecast"

    const latitude =document.getElementById("latitude").value;
    const longitude =document.getElementById("longitude").value;
    if (!latitude || !longitude) {
			alert("Please enter both latitude and longitude");
			return;
		}
    const url=`${baseEndpoint}?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

    const response = await fetch(url);
        const data = await response.json();
        const resultDiv = document.getElementById("weather-result");
				resultDiv.innerText = data.current_weather.temperature + " °C";
                if (!response.ok) {
									throw new Error("API request failed");
								}
        return data;
        
}

const getWeatherBtn = document.getElementById("getWeather");
		document.addEventListener("click", getWeather);
