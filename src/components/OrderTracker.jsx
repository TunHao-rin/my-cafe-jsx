import { useEffect, useState } from "react";

const STEPS = ["Received", "Brewing", "Ready"];

export default function OrderTracker({ orderId }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    let current = 0;
    const id = setInterval(() => {
      current += 1;
      setStep(current);
      if (current === STEPS.length - 1) clearInterval(id);
    }, 2000);
    return () => clearInterval(id);
  }, [orderId]);

  return (
    <div>
      <p className="meta">Order #{orderId}</p>
      <div className="row" style={{ justifyContent: "center" }}>
        {STEPS.map((name, i) => (
          <span key={name} style={{ fontWeight: i === step ? 700 : 400, opacity: i <= step ? 1 : 0.4 }}>
            {i <= step ? "✅" : "⬜"} {name}
          </span>
        ))}
      </div>
    </div>
  );
}