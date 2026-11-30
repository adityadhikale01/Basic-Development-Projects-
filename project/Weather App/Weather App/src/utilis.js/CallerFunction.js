let API_KEY = '585837a4240d06c072b4f72f85d4d1cb';
let API_URL='https://api.openweathermap.org/data/2.5/weather?'

let fetchWeather = async () => {
        try {
            let response = await fetch(API_URL);
            let data = await response.json();
            console.log(data);
            onSearch(data);
        } catch (error) {
            console.error('Error fetching weather data:', error);
        }
    };

export {fetchWeather};