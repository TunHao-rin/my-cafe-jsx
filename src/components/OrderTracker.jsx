import { useEffect, useState } from "react";

export default function OrderTracker({ orderId }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    let currentStep = 0;

    const intervalId = setInterval(() => {
      currentStep = currentStep + 1;
      setStep(currentStep);
      if (currentStep === 2) {
        clearInterval(intervalId);
      }
    }, 2000);

    return () => {
      clearInterval(intervalId);
    };
  }, [orderId]);

  return (
    <div className="mb-4">
      <p className="text-sm text-gray-500">Order #{orderId}</p>
      <p>{step >= 0 ? "✅" : "⬜"} Received</p>
      <p>{step >= 1 ? "✅" : "⬜"} Brewing</p>
      <p>{step >= 2 ? "✅" : "⬜"} Ready</p>
    </div>
  );
}
