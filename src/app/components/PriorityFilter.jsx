'use client';

// Dropdown menu to filter tickets by priority
const OPTIONS = ['All', 'Low', 'Medium', 'High', 'Critical'];

export default function PriorityFilter({ value, onChange }) {
  return (
    <label className="block">
      <span className="block text-sm mb-1">Priority</span>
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