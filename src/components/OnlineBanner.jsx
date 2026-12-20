export default function OnlineBanner({ isOnline }) {
  if (isOnline) return null;

  return (
    <div className="mb-3 rounded-lg bg-[#fde8e8] p-2.5 text-[#c0392b]">
      You are offline. Placing an order is disabled until you are back online.
    </div>
  );
}
