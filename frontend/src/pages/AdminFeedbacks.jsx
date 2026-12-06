import { useEffect, useState } from "react";
import fetchData from "../utils/fetchData";
import "./AdminFeedbacks.css";

const formatDate = (value) => {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return date.toLocaleString("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

function AdminFeedbacks() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchData("/feedbacks")
      .then(setFeedbacks)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="admin-panel admin-feedbacks">
      <h2>Customer feedbacks</h2>

      <p className="admin-description">
        Messages sent through the Contact Us form.
      </p>

      {loading && <p className="admin-empty">Loading feedbacks...</p>}

      {error && <p className="admin-message error">{error}</p>}

      {!loading && !error && feedbacks.length === 0 && (
        <p className="admin-empty">No feedbacks yet.</p>
      )}

      {!loading && !error && feedbacks.length > 0 && (
        <div className="admin-feedback-list">
          {feedbacks.map((feedback) => (
            <article className="admin-feedback-card" key={feedback.feedback_id}>
              <div className="admin-feedback-header">
                <div>
                  <h3>{feedback.name}</h3>

                  <a
                    href={`mailto:${feedback.email}`}
                    className="admin-feedback-email"
                  >
                    {feedback.email}
                  </a>
                </div>

                <time className="admin-feedback-date">
                  {formatDate(feedback.created_at)}
                </time>
              </div>

              <p className="admin-feedback-message">{feedback.message}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default AdminFeedbacks;
