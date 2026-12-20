import { useEffect, useState } from "react";
import { fetchReviews } from "../data/api.js";
import Panel from "./Panel.jsx";

export default function ReviewsPanel({ itemId, onClose }) {
  const [reviews, setReviews] = useState(null);

  useEffect(() => {
    let ignore = false;

    fetchReviews(itemId).then((data) => {
      if (!ignore) {
        setReviews(data);
      }
    });

    return () => {
      ignore = true;
    };
  }, [itemId]);

  return (
    <Panel title="Reviews">
      {reviews === null && <p className="text-center text-gray-500">Loading reviews…</p>}
      {reviews !== null && reviews.length === 0 && <p className="text-center text-gray-500">No reviews yet</p>}
      {reviews !== null &&
        reviews.map((r) => (
          <div key={r.id} className="flex items-center justify-between border-b border-[#eee] py-2">
            <span>
              <strong>{r.author}</strong> · {r.stars} stars · {r.text}
            </span>
          </div>
        ))}
      <button
        className="mt-3 cursor-pointer rounded-lg bg-[#f1f2f6] px-3.5 py-2.5"
        onClick={onClose}
      >
        Close
      </button>
    </Panel>
  );
}
