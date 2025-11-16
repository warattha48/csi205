import { useState } from "react";

export default function Calculator() {
  const [screen, setScreen] = useState(0);
  const [state, setState] = useState("Idle");
  const [currentValue, setCurrentValue] = useState(0);
  const [storedValue, setStoredValue] = useState(null);
  const [lastOperator, setLastOperator] = useState(null);
  const [lastOperand, setLastOperand] = useState(null);

  const calc = (a, b, op) => {
    if (op === "+") return a + b;
    if (op === "-") return a - b;
    return b;
  };

  const updateScreen = (value) => setScreen(value);

  const nemberClicked = (number) => {
    let newValue = currentValue;
    let newState = state;

    if (state === "Idle" || state === "AfterOperator" || state === "AfterEqual") {
      newValue = number;
      newState = "TypingNumber";
    } else if (state === "TypingNumber") {
      newValue = currentValue * 10 + number;
    }

    setCurrentValue(newValue);
    setState(newState);
    updateScreen(newValue);
  };

  const operatorClicked = (operator) => {
    let newStored = storedValue;
    if (state === "TypingNumber" || state === "AfterEqual") {
      if (storedValue === null) {
        newStored = currentValue;
      } else if (lastOperator) {
        newStored = calc(storedValue, currentValue, lastOperator);
      }
      setStoredValue(newStored);
      setLastOperator(operator);
      setState("AfterOperator");
      updateScreen(newStored);
    }
  };

  const equalClicked = () => {
    if (state === "TypingNumber") {
      if (lastOperator) {
        const result = calc(storedValue, currentValue, lastOperator);
        setStoredValue(result);
        setLastOperand(currentValue);
        updateScreen(result);
        setState("AfterEqual");
        setCurrentValue(result);
      }
    } else if (state === "AfterEqual") {
      if (lastOperator && lastOperand !== null) {
        const result = calc(storedValue, lastOperand, lastOperator);
        setStoredValue(result);
        updateScreen(result);
        setCurrentValue(result);
      }
    }
  };

  const ceClicked = () => {
    if (state === "TypingNumber") {
      setCurrentValue(0);
      setState("Idle");
      updateScreen(0);
    } else {
      setState("Idle");
      setCurrentValue(0);
      setStoredValue(null);
      setLastOperator(null);
      setLastOperand(null);
      updateScreen(0);
    }
  };

  return (
    <div className="container text-center mt-5">
      <div className="border border-3 rounded-4 p-3 mx-auto" style={{ maxWidth: "320px" }}>
        {/* จอแสดงผล */}
        <div className="form-control text-end bg-light mb-3 fs-3">
          {screen}
        </div>

        {/* แถวปุ่ม */}
        <div className="d-grid gap-2 d-md-flex justify-content-md-center mb-2">
          <button className="btn btn-success" disabled>MC</button>
          <button className="btn btn-success" disabled>MR</button>
          <button className="btn btn-success" disabled>M+</button>
          <button className="btn btn-success" disabled>M−</button>
          <button className="btn btn-danger" onClick={ceClicked}>CE</button>
        </div>

        {[[7, 8, 9], [4, 5, 6], [1, 2, 3]].map((row, i) => (
          <div key={i} className="d-grid gap-2 d-md-flex justify-content-md-center mb-2">
            {row.map((n) => (
              <button key={n} className="btn btn-info text-dark" onClick={() => nemberClicked(n)}>
                {n}
              </button>
            ))}
            {i === 0 && (
              <>
                <button className="btn btn-success" disabled>÷</button>
                <button className="btn btn-success" disabled>√</button>
              </>
            )}
            {i === 1 && (
              <>
                <button className="btn btn-success" disabled>×</button>
                <button className="btn btn-success" disabled>%</button>
              </>
            )}
            {i === 2 && (
              <>
                <button className="btn btn-success" onClick={() => operatorClicked("-")}>−</button>
                <button className="btn btn-success" disabled>1/x</button>
              </>
            )}
          </div>
        ))}

        <div className="d-grid gap-2 d-md-flex justify-content-md-center">
          <button className="btn btn-info text-dark" onClick={() => nemberClicked(0)}>0</button>
          <button className="btn btn-info" disabled>.</button>
          <button className="btn btn-info" disabled>+/−</button>
          <button className="btn btn-success" onClick={() => operatorClicked("+")}>+</button>
          <button className="btn btn-success" onClick={equalClicked}>=</button>
        </div>
      </div>

    </div>
  );
}
