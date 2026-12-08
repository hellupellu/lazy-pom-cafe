import { Link } from "react-router";
import { useCartContext } from "../hooks/contextHooks";
import "./SideCart.css";

/** Show the shopping cart in a side panel. */
function SideCart({ isOpen, onClose }) {
  const { cartItems, changeQuantity, removeFromCart } = useCartContext();

  /** Calculate the total price and quantity of all products. */
  let totalPrice = 0;
  let totalQuantity = 0;

  for (const item of cartItems) {
    totalPrice += item.price * item.quantity;
    totalQuantity += item.quantity;
  }

  return (
    <>
      <div
        className={`sidecart-overlay ${isOpen ? "open" : ""}`}
        onClick={onClose}
      ></div>

      <aside className={`sidecart ${isOpen ? "open" : ""}`}>
        <div className="sidecart-header">
          <h2>MY CART ({totalQuantity})</h2>
          <button onClick={onClose}>×</button>
        </div>

        <div className="sidecart-content">
          {cartItems.length > 0 ? (
            cartItems.map((item) => (
              <div className="sidecart-item" key={item.product_id}>
                <img src={item.image_url} alt={item.name} />

                <div className="sidecart-item-info">
                  <h3>{item.name}</h3>

                  <div className="sidecart-quantity">
                    <button onClick={() => changeQuantity(item.product_id, -1)}>
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => changeQuantity(item.product_id, 1)}>
                      +
                    </button>
                  </div>

                  <button
                    className="sidecart-remove"
                    onClick={() => removeFromCart(item.product_id)}
                  >
                    Remove
                  </button>

                  <p>{(item.price * item.quantity).toFixed(2)} €</p>
                </div>
              </div>
            ))
          ) : (
            <p>Your cart is empty.</p>
          )}

          {cartItems.length > 0 && (
            <div className="sidecart-pickup">
              <h3>Pickup</h3>
              <p>Select pickup date and time at checkout.</p>
            </div>
          )}
        </div>

        <div className="sidecart-footer">
          <div className="sidecart-total">
            <span>Total</span>
            <strong>{totalPrice.toFixed(2)} €</strong>
          </div>

          <div className="sidecart-buttons">
            <Link to="/cart" onClick={onClose}>
              View cart
            </Link>

            {cartItems.length > 0 && (
              <Link to="/checkout" onClick={onClose}>
                Checkout
              </Link>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}

export default SideCart;
