'use client';

// Shows tickets added to My Queue with remove and clear options
export default function MyQueueSummary({ tickets, queue, onRemove, onClear }) {
  const ids = Object.keys(queue); // ticket IDs in queue
  const byId = new Map(tickets.map((t) => [t.id, t])); // quick lookup

  return (
    <div className="rounded border border-neutral-800 bg-neutral-950 p-4">
      <div className="flex items-center justify-between">
        <strong>My Queue ({ids.length})</strong>
        <button className="text-sm underline" onClick={onClear}>
          Clear Queue
        </button>
      </div>

      {ids.length === 0 ? (
        <p className="text-sm text-neutral-400 mt-1">No tickets in your queue.</p>
      ) : (
        <ul className="mt-2 space-y-1">
          {ids.map((id) => {
            const ticket = byId.get(id);
            return (
              <li key={id} className="flex items-center justify-between text-sm">
                <span className="truncate">{ticket ? ticket.title : id}</span>
                <button className="underline" onClick={() => onRemove(id)}>
                  Remove
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}