'use client';

import TicketCard from './TicketCard';

// Displays a list of TicketCard components
export default function TicketList({ tickets, queue, onAddToQueue }) {
  if (!tickets?.length) return null; // no tickets to show

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {tickets.map((ticket) => (
        <TicketCard
          key={ticket.id}                // use id as stable key
          ticket={ticket}
          isQueued={!!queue[ticket.id]}  // check if in queue
          onAdd={() => onAddToQueue(ticket.id)}
        />
      ))}
    </div>
  );
}