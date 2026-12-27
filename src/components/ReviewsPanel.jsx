import { useEffect, useState } from "react";
import { fetchReviews } from "../data/api.js";
import Panel from "./Panel.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import { themeClasses } from "../context/themeClasses.js";

export default function ReviewsPanel({ itemId, onClose }) {
  const [reviews, setReviews] = useState(null);
  const { theme } = useTheme();
  const c = themeClasses[theme];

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
      {reviews === null && <p className={`text-center ${c.muted}`}>Loading reviews…</p>}
      {reviews !== null && reviews.length === 0 && <p className={`text-center ${c.muted}`}>No reviews yet</p>}
      {reviews !== null &&
        reviews.map((r) => (
          <div key={r.id} className={`flex items-center justify-between border-b py-2 ${c.divider}`}>
            <span>
              <strong>{r.author}</strong> · {r.stars} stars · {r.text}
            </span>
          </div>
        ))}
      <button className={`mt-3 cursor-pointer rounded-lg px-3.5 py-2.5 ${c.ghost}`} onClick={onClose}>
        Close
      </button>
    </Panel>
  );
}
