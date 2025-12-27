import { useState } from 'react'
import './App.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSpinner } from '@fortawesome/free-solid-svg-icons/faSpinner';

function App() {

  let [city, setCity] = useState("");
  let [response, setResponse] = useState();
  let [loading, setLoading] = useState(false);
  let apikey = import.meta.env.VITE_app_key;

  let getData = (e) => {
    setLoading(true);
    setResponse(undefined);
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric
`)
      .then((data) => { return data.json() })
      .then((data) => {
        if (data.cod === "404") {
          console.log(data);
          setResponse(null);
        }
        else {
          console.log(data);
          setResponse(data);
        }
        setLoading(false);

      })
  .catch((err) => console.log(err));
  e.preventDefault();
} 

  return (
  <div>
      <form onSubmit={getData}>
      <input className='inputCity' type="text" name='cityName' value={city} onChange={(e)=>setCity(e.target.value)} />
        <button className='submitButton' type='submit'>Submit</button>
      </form>

      {
      response
              ?
                (<div className='output'>
                  <h1>{response.name}</h1>
                  <h2>{response.sys.country }</h2>
                  <h1>{response.main.temp}&deg;C</h1>
                  
                </div>)
              :
                <p className='error'>No data found!</p>
      }
      {
        loading
          ? <div className='loadpage'>
            <FontAwesomeIcon icon={faSpinner} spin size="5x" className='icon' />
            </div> 
          :''
      }
      
  </div>
      )

}

export default App
