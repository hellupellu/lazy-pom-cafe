import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import "./Profile.css";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  const [inputs, setInputs] = useState({
    name: "",
    email: "",
    phone_number: "",
  });

  useEffect(() => {
    const loadProfile = async () => {
      const token = localStorage.getItem("customerToken");

      if (!token) {
        setError("You are not logged in.");
        setLoading(false);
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
    };

    loadProfile();
  }, []);

  const handleChange = (event) => {
    setInputs({
      ...inputs,
      [event.target.name]: event.target.value,
    });
  };

  const handleEdit = () => {
    setError("");
    setIsEditing(true);
  };

  const handleCancel = () => {
    setInputs({
      name: user.name,
      email: user.email,
      phone_number: user.phone_number || "",
    });

    setIsEditing(false);
    setError("");
  };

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
    } catch (error) {
      setError(error.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("customerToken");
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
    </main>
  );
}

export default Profile;
