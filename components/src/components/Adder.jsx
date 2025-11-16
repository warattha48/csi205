import { useState, useEffect } from "react";
import Value from "./Value";


const Adder = ({ name }) => {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  return (
    <div
      className="border border-black border-2 rounded-3 mx-auto mt-3 p-3 font-bold w-12"
      style={{ width: "fit-content", backgroundColor: "#fff" }}
    >
      <h1 className="text-center text-primary fw-bold mb-3">{name || "ADD"}</h1>

      <div className="d-flex justify-content-center align-items-center gap-2 mb-6">
        <span className="badge bg-secondary fs-6 px-3 py-2">A = {a}</span>
        <span className="badge bg-primary fs-6 px-4 py-2">A + B = {a + b}</span>
        <span className="badge bg-secondary fs-6 px-3 py-2">B = {b}</span>
      </div>

      <div className="d-flex gap-2 justify-content-center text-center text-primary">
        <Value
          className=""
          name={"A"}
          intial={0}
          type={"int"}
          value={a}
          setValue={setA}
        />
        <Value name={"B"} intial={0} type={"int"} value={b} setValue={setB} />
      </div>
    </div>
  );
};

export default Adder;

// import { useState, useEffect } from "react";
// import { useState } from "react";
// import Value from "./Value";
// import { fetchProducts } from "../data/products";

// const Adder = ({ name }) => {
//   const [a, setA] = useState(0);
//   const [b, setB] = useState(0);
//   const [product, setProduct] = useState([]);
//   const [carts, setCarts] = useState([]);

//   useEffect(() => {
//     setProduct(fetchProducts());
//   }, []);

//   useEffect(() => console.log(product), [product]);

//   return (
//     <div
//       className="border border-black border-2 rounded-3 mx-auto mt-3 p-3 font-bold w-12"
//       style={{ width: "fit-content", backgroundColor: "#fff" }}
//     >
//       <h1 className="text-center text-primary fw-bold mb-3">{name || "ADD"}</h1>

//       <div className="d-flex justify-content-center align-items-center gap-2 mb-6">
//         <span className="badge bg-secondary fs-6 px-3 py-2">A = {a}</span>
//         <span className="badge bg-primary fs-6 px-4 py-2">A + B = {a + b}</span>
//         <span className="badge bg-secondary fs-6 px-3 py-2">B = {b}</span>
//       </div>

//       <div className="d-flex gap-2 justify-content-center text-center text-primary">
//         <Value
//           className=""
//           name={"A"}
//           intial={0}
//           type={"int"}
//           value={a}
//           setValue={setA}
//         />
//         <Value name={"B"} intial={0} type={"int"} value={b} setValue={setB} />
//       </div>
//     </div>
//   );
// };

// export default Adder;
