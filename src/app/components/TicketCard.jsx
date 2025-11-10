'use client';

// Displays a single ticket with details and an "Add to My Queue" button
export default function TicketCard({ ticket, isQueued, onAdd }) {
  const { title, description, priority, status, assignee, updatedAt } = ticket;

  return (
    <div className="rounded border border-neutral-800 bg-neutral-950 p-4">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold">{title}</h3>
        <span className="text-xs px-2 py-1 rounded bg-neutral-800">{priority}</span>
      </div>

      <p className="text-sm mt-2 text-neutral-300">{description}</p>

      <div className="mt-3 text-sm space-y-1 text-neutral-300">
        <div><span className="text-neutral-500">Status:</span> {status}</div>
        <div><span className="text-neutral-500">Assignee:</span> {assignee}</div>
        <div className="text-xs text-neutral-500">
          Updated: {new Date(updatedAt).toLocaleString()}
        </div>
      </div>

      <button
        className="mt-3 w-full rounded px-3 py-2 bg-neutral-800 hover:bg-neutral-700 disabled:opacity-50"
        disabled={isQueued}
        onClick={onAdd}
      >
        {isQueued ? 'In My Queue' : 'Add to My Queue'}
      </button>

      {isQueued && (
        <p className="text-xs mt-1 text-neutral-500">Already added.</p>
      )}
    </div>
  );
}