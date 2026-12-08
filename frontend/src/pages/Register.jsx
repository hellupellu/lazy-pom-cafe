import { useState } from "react";
import { Link, useNavigate } from "react-router";
import "./Register.css";

/** Show the registration form for new customers. */
function Register() {
  const navigate = useNavigate();

  const [inputs, setInputs] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  /** Update the input values when they change.
   * @param {object} event - The input change event.
   */
  const handleChange = (event) => {
    setInputs({
      ...inputs,
      [event.target.name]: event.target.value,
    });
  };

  /** Register the new user and go to login page.
   * @param {object} event - The form submission event.
   */
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const response = await fetch("/api/v1/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(inputs),
      });

      if (!response.ok) {
        throw new Error("Registration failed");
      }

      navigate("/login");
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <main className="register">
      <h1>Sign up</h1>
      <p>Create an account at Lazy Pom Cafe!</p>

      <form className="register-form" onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={inputs.name}
          onChange={handleChange}
          required
        />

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
          minLength={8}
          required
        />

        {error && <p className="register-error">{error}</p>}

        <button type="submit">Sign up</button>

        <p>
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </form>
    </main>
  );
}

export default Register;
