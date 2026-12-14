import { Fragment } from "react";
import dayjs from "dayjs";
import buyAgain from "../../assets/images/icons/buy-again.png";

export function OrdersDetailGrid({ order }) {
  return (
    <div className="order-details-grid">
      {order.products.map((orderItem) => {
        return (
          <Fragment key={orderItem.product.id}>
            <div className="product-image-container">
              <img src={orderItem.product.image} />
            </div>

            <div className="product-details">
              <div className="product-name">{orderItem.product.name}</div>
              <div className="product-delivery-date">
                {`Arriving on: ${dayjs(orderItem.estimatedDeliveryTimeMs).format("MMMM d")}`}
              </div>
              <div className="product-quantity">{`Quantity: ${orderItem.quantity}`}</div>
              <button className="buy-again-button button-primary">
                <img className="buy-again-icon" src={buyAgain} />
                <span className="buy-again-message">Add to Cart</span>
              </button>
            </div>

            <div className="product-actions">
              <a href={`/tracking/${order.id}/${orderItem.product.id}`}>
                <button className="track-package-button button-secondary">
                  Track package
                </button>
              </a>
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}
