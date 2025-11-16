import { NavLink } from "react-router-dom";


function Navbar ({products, Carts, setToken}) { 
  return (
    <div className="bg-primary py-2">
      <div className="d-flex justify-content-center gap-3">
        <NavLink to="/" className="btn btn-success text-white fw-bold">Home</NavLink>
        <NavLink to="/calculator" className="btn btn-success text-white fw-bold">Calculator</NavLink>
        <NavLink to="/animation" className="btn btn-success text-white fw-bold">Animation</NavLink>
        <NavLink to="/components" className="btn btn-success text-white fw-bold">Component</NavLink>
        <NavLink to="/todos" className="btn btn-success text-white fw-bold">ToDo</NavLink>
        <NavLink to="/products" className="btn btn-success text-white fw-bold">Products</NavLink>
     
        <NavLink to="/carts" className="btn btn-success text-white fw-bold">Carts</NavLink>
        <button className="btn btn-outline-danger" style={{marginLeft: '1rem'}} onClick={() => {setToken('')}}>Logout</button>
      </div>

      
    </div>
  );
};

export default Navbar;

