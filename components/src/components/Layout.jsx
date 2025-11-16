

import { Outlet } from "react-router-dom";
import Header from "./Header";
import Navbar from './Navbar'
import Footer from "./Footer";

function Layout  ( {product, carts, setToken }) {

  return (
    <div className="d-flex flex-column min-vh-100 vw-100" style={{ margin: 0, padding: 0 }}>
      <Header />
      <Navbar products={product} carts={carts} setToken={setToken} />
      <main className="flex-grow-1 bg-warning p-4 w-100">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
