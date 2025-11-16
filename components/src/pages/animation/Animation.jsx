import { useEffect, useRef, useState } from "react";
import bgImage from "../../assets/images/background.jpg";
import basketball from "../../assets/images/basketball.png.webp";
import football from "../../assets/images/football.png";
import volleyball from "../../assets/images/volleyball.png";
import human from "../../assets/images/human2.png";
import cartoon from "../../assets/images/cartoon.png";

export default function Animate() {
  const fieldWidth = 600;
  const fieldHeight = 300;
  const ballDiameter = 100;

  const maxX = fieldWidth - ballDiameter;
  const maxY = fieldHeight - ballDiameter;

  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const [goRight, setGoRight] = useState(true);
  const [goDown, setGoDown] = useState(true);
  const [running, setRunning] = useState(false);
  const [selectedBall, setSelectedBall] = useState("football");

  const vx = 5;
  const vy = 5;
  const intervalRef = useRef(null);

  // Object เก็บรูปภาพแต่ละประเภท
  const ballImages = {
    none: null,
    basketball: basketball,
    football: football,
    volleyball: volleyball,
    human: human,
    cartoon: cartoon,
  };

  const toggleRun = () => setRunning((prev) => !prev);

  const handleBallSelect = (ballType) => {
    setSelectedBall(ballType);
  };

  const calculate = () => {
    setX((prevX) => {
      let newX = prevX + (goRight ? vx : -vx);
      if (newX >= maxX) {
        setGoRight(false);
        newX = maxX;
      } else if (newX <= 0) {
        setGoRight(true);
        newX = 0;
      }
      return newX;
    });

    setY((prevY) => {
      let newY = prevY + (goDown ? vy : -vy);
      if (newY >= maxY) {
        setGoDown(false);
        newY = maxY;
      } else if (newY <= 0) {
        setGoDown(true);
        newY = 0;
      }
      return newY;
    });
  };

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(calculate, 25);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [running, goRight, goDown]);

  // กำหนด style ของลูกบอลตามที่เลือก
  const ballStyle = {
    width: ballDiameter,
    height: ballDiameter,
    left: x,
    top: y,
    backgroundColor: selectedBall === "none" ? "grey" : "transparent",
    backgroundImage: ballImages[selectedBall] ? `url(${ballImages[selectedBall]})` : "none",
    backgroundPosition: "center",
    backgroundSize: "contain",
    backgroundRepeat: "no-repeat",
  };

  return (
    <div className="border rounded-4 p-4 m-auto" style={{ width: "fit-content" }}>
      {/* สนาม */}
      <div
        className="border rounded-4 position-relative overflow-hidden bg-light"
        style={{
          width: fieldWidth,
          height: fieldHeight,
          backgroundImage: `url(${bgImage})`,
          backgroundPosition: "center",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* ลูกบอล */}
        <div
          className="position-absolute rounded-circle"
          style={ballStyle}
        ></div>
      </div>

      {/* ปุ่มควบคุม */}
      <div className="d-flex justify-content-between align-items-center mt-3">
        <button
          id="run"
          className={`btn ${running ? "btn-warning" : "btn-success"}`}
          onClick={toggleRun}
        >
          <i className={`bi ${running ? "bi-pause" : "bi-play"}`}></i>&nbsp;
          {running ? "PAUSE" : "RUN"}
        </button>

        <div className="d-flex gap-2 flex-wrap justify-content-end">
          <button 
            className={`btn ${selectedBall === "none" ? "btn-secondary" : "btn-outline-secondary"}`}
            onClick={() => handleBallSelect("none")}
          >
            None
          </button>
          <button 
            className={`btn ${selectedBall === "basketball" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => handleBallSelect("basketball")}
          >
            Basketball
          </button>
          <button 
            className={`btn ${selectedBall === "football" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => handleBallSelect("football")}
          >
            Football
          </button>
          <button 
            className={`btn ${selectedBall === "volleyball" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => handleBallSelect("volleyball")}
          >
            Volleyball
          </button>
          <button 
            className={`btn ${selectedBall === "human" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => handleBallSelect("human")}
          >
            Human
          </button>
          <button 
            className={`btn ${selectedBall === "cartoon" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => handleBallSelect("cartoon")}
          >
            Cartoon
          </button>
        </div>
      </div>
    </div>
  );
}





// import { useEffect, useRef, useState } from "react";
// import bgImage from "../../assets/images/background.jpg";
// import football from "../../assets/images/football.png";

// export default function Animate() {
//   const fieldWidth = 600;
//   const fieldHeight = 300;
//   const ballDiameter = 100;

//   const maxX = fieldWidth - ballDiameter;
//   const maxY = fieldHeight - ballDiameter;

//   const [x, setX] = useState(0);
//   const [y, setY] = useState(0);
//   const [goRight, setGoRight] = useState(true);
//   const [goDown, setGoDown] = useState(true);
//   const [running, setRunning] = useState(false);

//   const vx = 5;
//   const vy = 5;
//   const intervalRef = useRef(null);

//   const toggleRun = () => setRunning((prev) => !prev);

//   const calculate = () => {
//     setX((prevX) => {
//       let newX = prevX + (goRight ? vx : -vx);
//       if (newX >= maxX) {
//         setGoRight(false);
//         newX = maxX;
//       } else if (newX <= 0) {
//         setGoRight(true);
//         newX = 0;
//       }
//       return newX;
//     });

//     setY((prevY) => {
//       let newY = prevY + (goDown ? vy : -vy);
//       if (newY >= maxY) {
//         setGoDown(false);
//         newY = maxY;
//       } else if (newY <= 0) {
//         setGoDown(true);
//         newY = 0;
//       }
//       return newY;
//     });
//   };

//   useEffect(() => {
//     if (running) {
//       intervalRef.current = setInterval(calculate, 25);
//     } else {
//       clearInterval(intervalRef.current);
//     }

//     return () => clearInterval(intervalRef.current);
//   }, [running, goRight, goDown]);

//   return (
//     <div className="border rounded-4 p-4 m-auto" style={{ width: "fit-content" }}>
//       {/* สนาม */}
//       <div
//         className="border rounded-4 position-relative overflow-hidden bg-light"
//         style={{
//           width: fieldWidth,
//           height: fieldHeight,
//           backgroundImage: `url(${bgImage})`,
//           backgroundPosition: "center",
//           backgroundSize: "contain",
//           backgroundRepeat: "no-repeat",
//         }}
//       >
//         {/* ลูกบอล */}
//         <div
//           className="position-absolute rounded-circle"
//           style={{
//             width: ballDiameter,
//             height: ballDiameter,
//             left: x,
//             top: y,
//             backgroundImage: `url(${football})`,
//             backgroundPosition: "center",
//             backgroundSize: "contain",
//             backgroundRepeat: "no-repeat",
//           }}
//         ></div>
//       </div>

//       {/* ปุ่มควบคุม */}
//       <div className="d-flex justify-content-between align-items-center mt-3">
//         <button
//           id="run"
//           className={`btn ${running ? "btn-warning" : "btn-success"}`}
//           onClick={toggleRun}
//         >
//           <i className={`bi ${running ? "bi-pause" : "bi-play"}`}></i>&nbsp;
//           {running ? "PAUSE" : "RUN"}
//         </button>

//         <div className="d-flex gap-2 flex-wrap justify-content-end">
//           <button className="btn btn-secondary">None</button>
//           <button className="btn btn-outline-primary">Basketball</button>
//           <button className="btn btn-outline-primary">Football</button>
//           <button className="btn btn-outline-primary">Voleyball</button>
//           <button className="btn btn-outline-primary">Human</button>
//           <button className="btn btn-outline-primary">Cartoon</button>
//         </div>
//       </div>
//     </div>
//   );
// }
