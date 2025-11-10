'use client';

// Text input to search tickets by title or description
export default function SearchBox({ value, onChange }) {
  return (
    <label className="block">
      <span className="block text-sm mb-1">Search</span>
      <input
        type="text"
        placeholder="Search title or description"
        className="w-full rounded border border-neutral-700 bg-neutral-900 px-3 py-2"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}