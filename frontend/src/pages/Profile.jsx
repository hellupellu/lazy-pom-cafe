import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import "./Profile.css";
import { useCartContext } from "../hooks/contextHooks";

const statusLabels = {
  new: "Processing",
  ready: "Ready for pickup",
  collected: "Collected",
  cancelled: "Cancelled",
};

/** Show the user's profile information and order history. */
function Profile() {
  const navigate = useNavigate();
  const { logoutCart } = useCartContext();

  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [orders, setOrders] = useState([]);
  const [ordersError, setOrdersError] = useState("");
  const [ordersLoading, setOrdersLoading] = useState(true);

  const [inputs, setInputs] = useState({
    name: "",
    email: "",
    phone_number: "",
  });

  /** Load the user's profile information and order history. */
  useEffect(() => {
    const loadProfile = async () => {
      const token = localStorage.getItem("customerToken");

      if (!token) {
        setError("You are not logged in.");
        setLoading(false);
        setOrdersLoading(false);
        return;
      }

      try {
        const response = await fetch("/api/v1/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Failed to load profile");
        }

        const data = await response.json();

        setUser(data.user);
        setInputs({
          name: data.user.name,
          email: data.user.email,
          phone_number: data.user.phone_number || "",
        });
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }

      try {
        const response = await fetch("/api/v1/orders/my", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Failed to load order history");
        }

        const data = await response.json();
        setOrders(data);
      } catch (error) {
        setOrdersError(error.message);
      } finally {
        setOrdersLoading(false);
      }
    };

    loadProfile();
  }, []);

  /** Update the form inputs when they change.
   * @param {Object} event - The input change event.
   */
  const handleChange = (event) => {
    setInputs({
      ...inputs,
      [event.target.name]: event.target.value,
    });
  };

  /** Open the profile editing form. */
  const handleEdit = () => {
    setError("");
    setIsEditing(true);
  };

  /** Cancel the profile editing form and restore the original information. */
  const handleCancel = () => {
    setInputs({
      name: user.name,
      email: user.email,
      phone_number: user.phone_number || "",
    });

    setIsEditing(false);
    setError("");
  };

  /** Save the updated profile information.
   * @param {Object} event - The form submission event.
   */
  const handleSave = async (event) => {
    event.preventDefault();
    setError("");

    const token = localStorage.getItem("customerToken");

    try {
      const response = await fetch("/api/v1/auth/me", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(inputs),
      });

      if (!response.ok) {
        throw new Error("Failed to update profile");
      }

      const data = await response.json();

      setUser(data.user);
      setIsEditing(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      setError(error.message);
    }
  };

  /** Log out the user and go to the login page. */
  const handleLogout = () => {
    logoutCart();
    navigate("/login");
  };

  return (
    <main className="profile">
      <h1>My Profile</h1>

      {loading && <p>Loading profile...</p>}

      {error && !user && (
        <div>
          <p>{error}</p>
          <Link to="/login">Log in</Link>
        </div>
      )}

      {user && (
        <div className="profile-details">
          <h2>Personal information</h2>

          {isEditing ? (
            <form onSubmit={handleSave}>
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={inputs.name}
                onChange={handleChange}
                required
              />

              <label>Email</label>
              <input
                type="email"
                name="email"
                value={inputs.email}
                onChange={handleChange}
                required
              />

              <label>Phone number</label>
              <input
                type="tel"
                name="phone_number"
                value={inputs.phone_number}
                onChange={handleChange}
              />

              {error && <p className="profile-error">{error}</p>}

              <button type="submit">Save changes</button>
              <button type="button" onClick={handleCancel}>
                Cancel
              </button>
            </form>
          ) : (
            <>
              <p>
                <strong>Name:</strong> {user.name}
              </p>
              <p>
                <strong>Email:</strong> {user.email}
              </p>
              <p>
                <strong>Phone number:</strong>{" "}
                {user.phone_number || "Not added"}
              </p>

              <button onClick={handleEdit}>Edit profile</button>
              <button onClick={handleLogout}>Log out</button>
            </>
          )}
        </div>
      )}

      {user && (
        <section className="profile-details profile-orders">
          <h2>Order History</h2>

          {ordersLoading && <p>Loading orders...</p>}

          {ordersError && <p className="profile-error">{ordersError}</p>}

          {!ordersLoading && !ordersError && orders.length === 0 && (
            <p>You have no orders yet.</p>
          )}

          <div className="profile-orders-list">
            {orders.map((order) => (
              <div className="profile-order" key={order.order_id}>
                <h3>Order #{order.order_id}</h3>

                <p>
                  <strong>Status:</strong>{" "}
                  {statusLabels[order.status] || order.status}
                </p>

                <p>
                  <strong>Pickup:</strong> {order.pickup_time}
                </p>

                {order.items.map((item) => (
                  <p key={item.product_id}>
                    {item.quantity} × {item.name}
                  </p>
                ))}

                <p>
                  <strong>Total:</strong> {Number(order.total_price).toFixed(2)}{" "}
                  €
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default Profile;
