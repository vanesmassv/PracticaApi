import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [cuidad, setCuidad] = useState("");
  const [weather, setWeather] = useState(null);

  const buscarclima = () => {
    if (!cuidad) {
      alert("Escribe una ciudad");
      return;
    }

    axios
      .get(`http://localhost:3001/weather?cuidad=${cuidad}`)
      .then((res) => setWeather(res.data))   //se ocupa guardar los datos para poder reflejar la informacion que recibimos del json
      .catch((err) => console.log(err));
  };

  return (
    <>
      <div className="container bg-secondary rounded shadow d-flex flex-column align-items-center p-4">
        <div className="d-flex flex-column align-items-center justify-content-center ">
          <p className="fs-3 text-white ms-3 me-3">Consulta el clima de cualquier cuidad!</p>
          <input
            className="w-50 mt-3 rounded-2 border-2 form-control focus-ring-0"
            type="text"
            value={cuidad}
            onChange={(e) => setCuidad(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && buscarclima()}
            placeholder="Ingrese una ciudad"
          />
          <button 
          className="btn btn-primary w-25 mt-3 border-2 rounded-2 focus-ring-0" 
          onClick={buscarclima}
          >Buscar clima</button>
        </div>
        
        {weather && (   /*se muestra solamente si busca la cuidad, se puede quitar pero se mira bien asi*/
        <div className="w-75 bg-white rounded m-3 p-3 text-center shadow">
          <h3 className="mb-3">Clima en {weather.location.name}, {weather.location.country}</h3>
          <div className="row text-start">
            
            <div className="col-md-6">
              <p><strong>Temperatura:</strong> {weather.current.temp_c}°C</p>
              <p><strong>Sensación térmica:</strong> {weather.current.feelslike_c}°C</p>
              <p><strong>Hora:</strong> {weather.location.localtime.split(" ")[1]}</p>
              <p><strong>Condición:</strong> {weather.current.condition.text}</p>
              <img src={weather.current.condition.icon} alt="icono clima" className="mb-2" />
            </div>
            
            <div className="col-md-6 d-flex flex-column align-items-center">
              <p><strong>Viento:</strong> {weather.current.wind_kph} km/h ({weather.current.wind_dir})</p>
              <p><strong>Humedad:</strong> {weather.current.humidity}%</p>
              <p><strong>Presión:</strong> {weather.current.pressure_mb} mb</p>
              <p><strong>Nubosidad:</strong> {weather.current.cloud}%</p>
              <p><strong>Visibilidad:</strong> {weather.current.vis_km} km</p>
            </div>
          </div>
        </div>
        )}
      </div>
    </>
  );
}

export default App;
