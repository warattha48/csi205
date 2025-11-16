import { useState } from 'react';
import Value from "../../components/Value";
import Adder from '../../components/Adder';
import Temperature from '../../components/Temperature';
import Timer from '../../components/Timer';


function App() {
  const [counter, setCounter] = useState(0);
 

   

  return (
    <div className="container mt-4">
      <div className="row" style={{ minHeight: '150px' }}>
        <div className="col-6 d-flex flex-column justify-content-between text-primary">
          <Value name={'COUNTER'} value={counter} setValue={setCounter}className="text-center text-primary" />
          <Timer className="text-center text-primary" />
        </div>
        <div className="col-6 d-flex align-items-center justify-content-end row mt-3">
          <Adder name="Add" />
        </div>
      </div>
      <div className="row mt-3">
        <div className="col-11 d-flex justify-content-center">
          <Temperature />
        </div>
      </div>
    </div>
  );
};

export default App;

