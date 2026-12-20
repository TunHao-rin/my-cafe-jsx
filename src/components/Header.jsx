export default function Header({ cartCount }) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
      <div>
        <span className="mr-2 text-2xl font-bold">☕ Bean &amp; Leaf</span>
        <span className="text-gray-500">order ahead, skip the line</span>
      </div>
      <div className="rounded-full bg-[#e3f0f6] px-4 py-2.5 font-semibold text-[#357ca0]">
        🛒 Cart ({cartCount})
      </div>
    </div>
  );
}
