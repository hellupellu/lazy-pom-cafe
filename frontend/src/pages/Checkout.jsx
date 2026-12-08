import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useCartContext } from "../hooks/contextHooks";
import "./Checkout.css";

/** Manage the checkout process. */
function Checkout() {
  const { cartItems, clearCart } = useCartContext();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  /** Load customer details if the user is logged in. */
  useEffect(() => {
    const loadCustomerDetails = async () => {
      const token = localStorage.getItem("customerToken");

      if (!token) {
        return;
      }

      try {
        const response = await fetch("/api/v1/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Failed to load customer details");
        }

        const data = await response.json();

        setName(data.user.name || "");
        setEmail(data.user.email || "");
        setPhone(data.user.phone_number || "");
      } catch (error) {
        console.log(error.message);
      }
    };

    loadCustomerDetails();
  }, []);

  /** Get the current date for the pickup date selection. */
  const today = new Date();

  const todayString =
    today.getFullYear() +
    "-" +
    String(today.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(today.getDate()).padStart(2, "0");

  const pickupTimes = [
    "10:00–11:00",
    "11:00–12:00",
    "12:00–13:00",
    "13:00–14:00",
    "14:00–15:00",
    "15:00–16:00",
    "16:00–17:00",
    "17:00–18:00",
  ];

  /** Calculate the total price of the items in the shopping cart. */
  let totalPrice = 0;

  for (const item of cartItems) {
    totalPrice += item.price * item.quantity;
  }

  /** Send the order for processing. */
  const placeOrder = async () => {
    setError("");
    setIsSubmitting(true);

    try {
      const token = localStorage.getItem("customerToken");

      const headers = { "Content-Type": "application/json" };

      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

      const response = await fetch("/api/v1/orders", {
        method: "POST",
        headers,
        body: JSON.stringify({
          name,
          phone,
          pickupDate,
          pickupTime,
          items: cartItems.map((item) => ({
            product_id: item.product_id,
            quantity: item.quantity,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not place order");
      }

      navigate("/order-confirmation", {
        state: {
          orderId: data.orderId,
          pickupDate,
          pickupTime,
          items: cartItems,
          totalPrice: data.totalPrice,
        },
      });
      clearCart();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="checkout">
      <h1>Checkout</h1>

      <div className="checkout-content">
        <section className="pickup-details">
          <h2>1. PICKUP</h2>

          {step === 1 ? (
            <>
              <div className="checkout-pickup-box">
                <p>Pickup location: Lazy Pom Cafe</p>

                <label>Pickup date</label>
                <input
                  type="date"
                  min={todayString}
                  value={pickupDate}
                  onChange={(event) => {
                    setPickupDate(event.target.value);
                    setPickupTime("");
                  }}
                />

                {pickupDate && (
                  <>
                    <label>Pickup time</label>

                    <div className="checkout-time-slots">
                      {pickupTimes.map((time) => {
                        const startHour = Number(time.slice(0, 2));

                        const isWeekend =
                          new Date(`${pickupDate}T12:00:00`).getDay() === 0 ||
                          new Date(`${pickupDate}T12:00:00`).getDay() === 6;

                        const isPast =
                          pickupDate === todayString &&
                          startHour <= today.getHours();

                        const isClosed = isWeekend && startHour < 12;

                        return (
                          <button
                            key={time}
                            type="button"
                            className={`checkout-time-slot ${pickupTime === time ? "selected" : ""}`}
                            disabled={isPast || isClosed}
                            onClick={() => setPickupTime(time)}
                          >
                            {time}
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>

              <button
                type="button"
                disabled={!pickupDate || !pickupTime}
                onClick={() => setStep(2)}
              >
                Save and continue
              </button>
            </>
          ) : (
            <div className="checkout-saved">
              <p>Lazy Pom Cafe</p>
              <p>
                {pickupDate} | {pickupTime}
              </p>

              <button type="button" onClick={() => setStep(1)}>
                Change
              </button>
            </div>
          )}

          <h2 className={step < 2 ? "checkout-inactive" : ""}>
            2. PERSONAL DETAILS
          </h2>

          {step === 2 && (
            <>
              <label>Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />

              <label>Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />

              <label>Phone number</label>
              <input
                type="tel"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
              />

              <button
                type="button"
                disabled={!name.trim() || !email.trim() || !phone.trim()}
                onClick={() => setStep(3)}
              >
                Save and continue
              </button>
            </>
          )}

          {step === 3 && (
            <div className="checkout-saved">
              <p>
                <strong>Name:</strong> {name}
              </p>
              <p>
                <strong>Email:</strong> {email}
              </p>
              <p>
                <strong>Phone number:</strong> {phone}
              </p>

              <button type="button" onClick={() => setStep(2)}>
                Change
              </button>
            </div>
          )}

          <h2 className={step < 3 ? "checkout-inactive" : ""}>3. PAYMENT</h2>

          {step === 3 && (
            <>
              <p>Pay at pickup</p>

              {error && <p>{error}</p>}

              <button
                type="button"
                disabled={cartItems.length === 0 || isSubmitting}
                onClick={placeOrder}
              >
                {isSubmitting ? "Placing order..." : "Place order"}
              </button>
            </>
          )}
        </section>

        <section className="order-summary">
          <h2>Order summary</h2>

          {cartItems.length > 0 ? (
            <>
              <div className="order-summary-items">
                {cartItems.map((item) => (
                  <div key={item.product_id}>
                    <p>{item.name}</p>
                    <p>
                      {item.quantity} x {Number(item.price).toFixed(2)} €
                    </p>
                  </div>
                ))}
              </div>

              <h3>Total: {totalPrice.toFixed(2)} €</h3>
            </>
          ) : (
            <p>Your cart is empty</p>
          )}
        </section>
      </div>
    </main>
  );
}

export default Checkout;
