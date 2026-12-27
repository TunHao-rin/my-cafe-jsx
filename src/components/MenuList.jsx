import MenuItemCard from "./MenuItemCard.jsx";

export default function MenuList({
  items, menuStatus, favorites, onRetry, onToggleFavorite, onAddToCart, onQuickAdd, onOpenReviews,
}) {
  if (menuStatus === "loading") {
    return (
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="rounded-[14px] border border-gray-400/40 p-3 text-center text-gray-500">
            Loading…
          </div>
        ))}
      </div>
    );
  }

  if (menuStatus === "error") {
    return (
      <div className="text-center text-gray-500">
        <p className="mb-3">Could not load the menu. Please try again.</p>
        <button
          className="cursor-pointer rounded-lg bg-[#357ca0] px-3.5 py-2.5 text-white"
          onClick={onRetry}
        >
          Retry
        </button>
      </div>
    );
  }

  if (items.length === 0) return <p className="text-center text-gray-500">No drinks match your search 😢</p>;

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <MenuItemCard
          key={item.id}
          item={item}
          isFavorite={favorites.includes(item.id)}
          onToggleFavorite={onToggleFavorite}
          onAddToCart={onAddToCart}
          onQuickAdd={onQuickAdd}
          onOpenReviews={onOpenReviews}
        />
      ))}
    </div>
  );
}
