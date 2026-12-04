import { useState } from "react";
import { useCartContext } from "../hooks/contextHooks";
import "./Checkout.css";

function Checkout() {
  const { cartItems } = useCartContext();

  const [step, setStep] = useState(1);

  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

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

  let totalPrice = 0;

  for (const item of cartItems) {
    totalPrice += item.price * item.quantity;
  }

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

                        const isPast =
                          pickupDate === todayString &&
                          startHour <= today.getHours();

                        return (
                          <button
                            key={time}
                            type="button"
                            className={`checkout-time-slot ${pickupTime === time ? "selected" : ""}`}
                            disabled={isPast}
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
              <p>{name}</p>
              <p>{email}</p>
              <p>{phone}</p>

              <button type="button" onClick={() => setStep(2)}>
                Change
              </button>
            </div>
          )}

          <h2 className={step < 3 ? "checkout-inactive" : ""}>3. PAYMENT</h2>

          {step === 3 && (
            <>
              <p>Pay at pickup</p>

              <button type="button" disabled>
                Place order
              </button>
            </>
          )}
        </section>

        <section className="order-summary">
          <h2>Order summary</h2>

          {cartItems.length > 0 ? (
            <>
              {cartItems.map((item) => (
                <div key={item.product_id}>
                  <p>{item.name}</p>
                  <p>
                    {item.quantity} x {Number(item.price).toFixed(2)} €
                  </p>
                </div>
              ))}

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
