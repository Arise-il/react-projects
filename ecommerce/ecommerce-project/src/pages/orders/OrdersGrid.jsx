import { OrdersHeader } from './OrdersHeader'
import { OrdersDetailGrid } from './OrdersDetailGrid'


export function OrdersGrid({ orders }) {
  return (
    <div className="orders-page">
      <div className="page-title">Your Orders</div>

      <div className="orders-grid">
        {orders.map((order) => {
          return (
            <div key={order.id} className="order-container">
              <OrdersHeader order={order} />
              <OrdersDetailGrid order={order}/>
            </div>
          );
        })}
      </div>
    </div>
  );
}
