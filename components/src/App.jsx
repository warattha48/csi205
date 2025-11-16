import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/home/Home";
import Calculator from "./pages/calculator/Calculator";
import Animation from "./pages/animation/Animation";
import ComponentsPage from "./pages/components/ComponentsPage";
import Todos from "./pages/Todos";
import { ToastProvider } from "./contexts/ToastContext";
import { CartProvider } from "./contexts/CartContext";
import Carts from "./pages/carts/Carts";
import Products from "./pages/products/Products"; // เปลี่ยนจาก products เป็น Products
import { useEffect, useState } from "react";
import { fetchProducts } from "./data/products";
import Login from "./pages/login/Login"

function App() {
  const [token, setToken] = useState("x");
  const [role, setRole] = useState("");

  const [product, setProduct] = useState([]);
  const [carts, setCarts] = useState([]);

  useEffect(() => {
    setProduct(fetchProducts());
  }, []);

  useEffect(() => console.log(product), [product]);

  if (token === "") {
    return <Login  setToken={setToken} setRole={setRole}/>;
  } else {
    return (
      <BrowserRouter basename="/csi205">
        <ToastProvider>
          <CartProvider>
            <Routes>
              <Route
                path="/"
                element={<Layout product={product} carts={carts} setToken={setToken} />}
              >
                <Route index element={<Home />} />
                <Route path="calculator" element={<Calculator />} />
                <Route path="animation" element={<Animation />} />
                <Route path="components" element={<ComponentsPage />} />
                <Route path="todos" element={<Todos />} />
                {/* เปลี่ยนจาก products เป็น Products */}
                <Route
                  path="products"
                  element={
                    <Products
                      product={product}
                      carts={carts}
                      setCarts={setCarts}
                    />
                  }
                />
                <Route
                  path="carts"
                  element={<Carts carts={carts} setCarts={setCarts} />}
                />
              </Route>
            </Routes>
          </CartProvider>
        </ToastProvider>
      </BrowserRouter>
    );
  }
}

export default App;
