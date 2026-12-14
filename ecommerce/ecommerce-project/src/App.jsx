import { HomePage } from "./pages/home/HomePage";
import { CheckoutPage } from "./pages/checkout/CheckoutPage";
import { Routes, Route } from "react-router";
import { OrdersPage } from "./pages/orders/OrdersPage";
import { TrackingPage } from "./pages/TrackingPage";
import "./App.css";
import { NotFoundPage } from "./pages/NotFoundPage";
import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const fetchAppData = async () => {
      const response = await axios.get("/api/cart-items?expand=product");
      setCart(response.data);
    }
    fetchAppData();
  }, []);

  return (
    <Routes>
      <Route path="/" element={<HomePage cart={cart} />}></Route>
      <Route path="Checkout" element={<CheckoutPage cart={cart} />}></Route>
      <Route path="Orders" element={<OrdersPage cart={cart}/>}></Route>
      <Route path="Tracking/:orderId/:productId" element={<TrackingPage cart={cart}  />}></Route>
      <Route path="*" element={<NotFoundPage cart={cart} />}></Route>
    </Routes>
  );
}

export default App;
