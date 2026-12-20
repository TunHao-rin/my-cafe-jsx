export default function Panel({ title, children }) {
  return (
    <div className="mb-4 rounded-[14px] border border-[#ddd] p-4">
      <h2 className="mb-4 text-lg font-bold">{title}</h2>
      {children}
    </div>
  );
}
