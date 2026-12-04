import { Link, useLocation } from "react-router";
import "./OrderConfirmation.css";

function OrderConfirmation() {
  const { state } = useLocation();

  if (!state?.orderId) {
    return (
      <main className="order-confirmation">
        <div className="confirmation-content">
          <h1>No confirmed order found</h1>
          <Link to="/shop" className="confirmation-button">
            Continue shopping
          </Link>
        </div>
      </main>
    );
  }

  const { orderId, pickupDate, pickupTime, items, totalPrice } = state;

  return (
    <main className="order-confirmation">
      <div className="confirmation-content">
        <div className="confirmation-icon">✓</div>

        <h1>Order confirmed!</h1>
        <p>Thank you for your order!</p>
        <p>Your order has been received by Lazy Pom Cafe.</p>

        <div className="confirmation-details">
          <h2>Order details</h2>

          <p>Order number: #{orderId}</p>
          <p>Pickup location: Lazy Pom Cafe</p>
          <p>Pickup date: {pickupDate}</p>
          <p>Pickup time: {pickupTime}</p>

          <h3>Your products</h3>

          {items.map((item) => (
            <div className="confirmation-item" key={item.product_id}>
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>{(item.price * item.quantity).toFixed(2)} €</span>
            </div>
          ))}

          <div className="confirmation-total">
            <strong>Total</strong>
            <strong>{totalPrice.toFixed(2)} €</strong>
          </div>

          <p>Payment method: Pay at pickup</p>
        </div>

        <Link to="/shop" className="confirmation-button">
          Continue shopping
        </Link>
      </div>
    </main>
  );
}

export default OrderConfirmation;
