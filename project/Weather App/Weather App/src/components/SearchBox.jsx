import {useState} from 'react';
import './SearchBox.css';
import {fetchWeather} from '../utilis.js/CallerFunction'

function SearchBox({onSearch}) {
    const [city,setCity] = useState('');
    const [error, setError] = useState(null);
    let API_URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    let handleChange = (e) => {
        setCity(e.target.value);
    }

    let handleSubmit = (e) => {
        e.preventDefault();
        fetchWeather();
        setCity('');
    }
    console.log(fetchWeather);
    return (      
        <div className="search-box">
            <input
                type="text"
                placeholder="Enter city name"
                value={city}
                onChange={handleChange}
            />
            <button onClick={handleSubmit}>Search</button>
        </div>
    );


}

export default SearchBox;