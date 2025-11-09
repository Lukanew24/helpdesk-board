'use client';

// Dropdown menu to filter tickets by status
const OPTIONS = ['All', 'Open', 'In Progress', 'On Hold', 'Resolved'];

export default function StatusFilter({ value, onChange }) {
  return (
    <label className="block">
      <span className="block text-sm mb-1">Status</span>
      <select
        className="w-full rounded border border-neutral-700 bg-neutral-900 px-3 py-2"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {OPTIONS.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}