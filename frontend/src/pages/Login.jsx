import { useState } from "react";
import { Link, useNavigate } from "react-router";
import "./Login.css";
import { useCartContext } from "../hooks/contextHooks";

/** Show the login form for customers and admin. */
function Login() {
  const navigate = useNavigate();
  const { loginCart } = useCartContext();

  const [inputs, setInputs] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  /** Update the input values when they change.
   * @param {Object} event - The input change event.
   */
  const handleChange = (event) => {
    setInputs({
      ...inputs,
      [event.target.name]: event.target.value,
    });
  };

  /** Log in the user and save their token.
   * @param {Object} event - The form submission event.
   */
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const response = await fetch("/api/v1/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(inputs),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      if (data.user.role === "admin") {
        localStorage.setItem("adminToken", data.token);
        navigate("/admin");
      } else if (data.user.role === "customer") {
        localStorage.removeItem("adminToken");
        localStorage.setItem("customerToken", data.token);
        loginCart(data.user.user_id);
        navigate("/");
      } else {
        throw new Error("Unknown user role");
      }
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <main className="login">
      <h1>Log in</h1>
      <p>Welcome back to Lazy Pom Cafe!</p>

      <form className="login-form" onSubmit={handleSubmit}>
        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={inputs.email}
          onChange={handleChange}
          required
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          value={inputs.password}
          onChange={handleChange}
          required
        />

        {error && <p className="login-error">{error}</p>}

        <button type="submit">Log in</button>

        <p>
          Don't have an account?{" "}
          <Link to="/register" className="login-signup-link">
            Sign up
          </Link>
        </p>
      </form>
    </main>
  );
}

export default Login;
