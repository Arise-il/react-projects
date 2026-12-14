import "./OrdersPage.css";
import { Header } from "../../components/Header";
import axios from "axios";
import { OrdersGrid } from './OrdersGrid'
import { useState, useEffect } from "react";


export function OrdersPage({ cart }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const getOrdersData = async () => {
      const response = await axios.get("/api/orders?expand=products")
      setOrders(response.data);
    }
    getOrdersData();

  }, []);
  return (
    <>
      <title>Orders</title>
      <link rel="icon" type="image/svg+xml" href="orders-favicon.png" />

      <Header cart={cart} />

      <OrdersGrid orders={orders} />
    </>
  );
}
