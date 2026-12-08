import { useState } from "react";
import "./Contact.css";

/** Show the contact form. */
function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /** Update the form input values.
   * @param {Object} event - The input change event.
   */
  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  /** Send the customer's message to the backend.
   * @param {Object} event - The form submission event.
   */
  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError("");
    setSubmitted(false);

    try {
      const response = await fetch("/api/v1/feedbacks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not send your message.");
      }

      setSubmitted(true);

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact" id="contact">
      <h2>Get in touch!</h2>
      <p className="contact-subtitle">
        Have a question, feedback or something you'd like to share? We'd love to
        hear from you!
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your name"
          value={formData.name}
          onChange={handleChange}
          maxLength={100}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Your email"
          value={formData.email}
          onChange={handleChange}
          maxLength={255}
          required
        />

        <textarea
          name="message"
          placeholder="Your message..."
          value={formData.message}
          onChange={handleChange}
          maxLength={2000}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send Message"}
        </button>

        {submitted && (
          <p className="contact-success">
            Thank you! Your message has been received. You're paw-some!
          </p>
        )}

        {error && (
          <p className="contact-error">
            {error === "email: Invalid value"
              ? "Please enter a valid email address."
              : error}
          </p>
        )}
      </form>
    </section>
  );
}

export default Contact;
