export default function OnlineBanner({ isOnline }) {
  if (isOnline) return null;

  return (
    <div style={{ background: "#fde8e8", color: "#c0392b", padding: 10, borderRadius: 8, marginBottom: 12 }}>
      You are offline. Placing an order is disabled until you are back online.
    </div>
  );
}