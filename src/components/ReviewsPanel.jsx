import { useEffect, useState } from "react";
import { fetchReviews } from "../data/api.js";
import Panel from "./Panel.jsx";

export default function ReviewsPanel({ itemId, onClose }) {
  const [reviews, setReviews] = useState(null);

  useEffect(() => {
    let ignore = false;
    fetchReviews(itemId).then((data) => {
      if (!ignore) setReviews(data);
    });
    return () => {
      ignore = true;
    };
  }, [itemId]);

  return (
    <Panel title="Reviews">
      {reviews === null && <p className="empty">Loading reviews…</p>}
      {reviews !== null && reviews.length === 0 && <p className="empty">No reviews yet</p>}
      {reviews !== null &&
        reviews.map((r) => (
          <div key={r.id} className="cart-line">
            <span>
              <strong>{r.author}</strong> · {"★".repeat(r.stars)} · {r.text}
            </span>
          </div>
        ))}
      <button className="btn ghost" onClick={onClose}>Close</button>
    </Panel>
  );
}