import { useState, useEffect } from "react";
import Value from "./Value";

const Temperature = () => {
  const [celsius, setCelsius] = useState(25);
  const [fahrenheit, setFahrenheit] = useState(77);
  const [kelvin, setKelvin] = useState(298.15);
  const [lastChanged, setLastChanged] = useState('celsius');

  // Temperature conversion with proper state management
  useEffect(() => {
    if (lastChanged === 'celsius') {
      setFahrenheit(parseFloat(((celsius * 9 / 5) + 32).toFixed(2)));
      setKelvin(parseFloat((celsius + 273.15).toFixed(2)));
    } else if (lastChanged === 'fahrenheit') {
      const newCelsius = (fahrenheit - 32) * 5 / 9;
      setCelsius(parseFloat(newCelsius.toFixed(2)));
      setKelvin(parseFloat((newCelsius + 273.15).toFixed(2)));
    } else if (lastChanged === 'kelvin') {
      const newCelsius = kelvin - 273.15;
      setCelsius(parseFloat(newCelsius.toFixed(2)));
      setFahrenheit(parseFloat((newCelsius * 9 / 5 + 32).toFixed(2)));
    }
  }, [celsius, fahrenheit, kelvin, lastChanged]);

  const handleCelsiusChange = (newValue) => {
    setLastChanged('celsius');
    setCelsius(newValue);
  };

  const handleFahrenheitChange = (newValue) => {
    setLastChanged('fahrenheit');
    setFahrenheit(newValue);
  };

  const handleKelvinChange = (newValue) => {
    setLastChanged('kelvin');
    setKelvin(newValue);
  };

  return (
    <div
      className="border border-black border-2 rounded-3 mx-auto mt-3 p-3"
      style={{ width: 'fit-content', backgroundColor: '#fff' }}
    >
      <h1 className="text-center text-primary fw-bold mb-3">TEMPERATURES</h1>
      
      {/* Display current temperatures */}
      <div className="d-flex gap-3 justify-content-center mb-3">
        <div className="bg-primary text-white px-3 py-2 rounded fw-bold">
          {celsius.toFixed(2)} °C
        </div>
        <div className="bg-primary text-white px-3 py-2 rounded fw-bold">
          {fahrenheit.toFixed(2)} °F
        </div>
        <div className="bg-primary text-white px-3 py-2 rounded fw-bold">
          {kelvin.toFixed(2)} °K
        </div>
      </div>

      {/* Temperature controls */}
      <div className="d-flex gap-3 text-primary">
        <Value
          name={'CELSIUS'}
          intial={25}
          type={'real'}
          value={celsius}
          setValue={handleCelsiusChange}
        />
        <Value
          name={'FAHRENHEIT'}
          intial={77}
          type={'real'}
          value={fahrenheit}
          setValue={handleFahrenheitChange}
        />
        <Value
          name={'KELVIN'}
          intial={298.15}
          type={'real'}
          value={kelvin}
          setValue={handleKelvinChange}
        />
      </div>
    </div>
  );
};

export default Temperature;



// import { useState, useEffect } from "react";
// import Value from "./Value";

// const Temperature = () => {
//   const [celsius, setCelsius] = useState(0);
//   const [fahrenheit, setFahrenheit] = useState(32);
//   const [kelvin, setKelvin] = useState(273.15);

//   // Convert from Celsius to others
//   useEffect(() => {
//     setFahrenheit((celsius * 9 / 5) + 32);
//     setKelvin(celsius + 273.15);
//   }, [celsius]);

//   // Convert from Fahrenheit to others
//   useEffect(() => {
//     setCelsius((fahrenheit - 32) * 5 / 9);
//     setKelvin((fahrenheit - 32) * 5 / 9 + 273.15);
//   }, [fahrenheit]);

//   // Convert from Kelvin to others
//   useEffect(() => {
//     setCelsius(kelvin - 273.15);
//     setFahrenheit((kelvin - 273.15) * 9 / 5 + 32);
//   }, [kelvin]);

//   return (
//     <div
//       className="border border-black border-2 rounded-3 mx-auto mt-3 p-3"
//       style={{ width: 'fit-content' }}
//     >
//       <h1 className="text-center text-primary">TEMPERATURE CONVERTER</h1>
//       <div className="d-flex gap-3">
//         <Value
//           name={'CELSIUS'}
//           intial={0}
//           type={'real'}
//           value={celsius}
//           setValue={setCelsius}
//         />
//         <Value
//           name={'FAHRENHEIT'}
//           intial={32}
//           type={'real'}
//           value={fahrenheit}
//           setValue={setFahrenheit}
//         />
//         <Value
//           name={'KELVIN'}
//           intial={273.15}
//           type={'real'}
//           value={kelvin}
//           setValue={setKelvin}
//         />
//       </div>
//     </div>
//   );
// };

// export default Temperature;