export function HashTag({ title, color }) {
  return (
    <div style={{ backgroundColor: color }} className="inline-block bg-amber-200 rounded-2xl px-4 py-2">
      {title}
    </div>
  );
}
