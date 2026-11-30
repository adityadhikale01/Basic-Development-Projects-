import { useState } from 'react'
import './App.css'

import SearchBox from './components/SearchBox.jsx';
import Wedgit from './components/Wedgit.jsx';

function App() {
  let[weatherData, setWeatherData] = useState({});

   let handleSearch = (data) => {
    setWeatherData(data);
    console.log("Data recived in App",data);
    console.log("Data recived in App",weatherData);
   }

  return (
    <div className="App">
      <SearchBox  onSearch={handleSearch} />
      <Wedgit  weatherData={weatherData} />
    </div>
  )
}

export default App
