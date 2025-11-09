'use client';

import { useEffect, useMemo, useState } from 'react';
import StatusFilter from './StatusFilter';
import PriorityFilter from './PriorityFilter';
import SearchBox from './SearchBox';
import TicketList from './TicketList';
import MyQueueSummary from './MyQueueSummary';
import StatusMessage from './StatusMessage';

export default function Board() {
  // Main data and UI states
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Controlled filter + search inputs
  const [filters, setFilters] = useState({ status: 'All', priority: 'All' });
  const [search, setSearch] = useState('');

  // Simple "My Queue" map to track selected tickets
  const [queue, setQueue] = useState({});

  // Fetch tickets once when the component loads
  useEffect(() => {
    let active = true;

    async function fetchTickets() {
      try {
        const res = await fetch('/api/tickets', { cache: 'no-store' });
        if (!res.ok) throw new Error('Failed to load tickets');
        const data = await res.json();
        if (active) setTickets(data);
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchTickets();
    return () => { active = false; }; // cleanup
  }, []);

  // Filter and search tickets — calculated each render
  const visibleTickets = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tickets.filter((t) => {
      const matchStatus = filters.status === 'All' || t.status === filters.status;
      const matchPriority = filters.priority === 'All' || t.priority === filters.priority;
      const matchSearch =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q);
      return matchStatus && matchPriority && matchSearch;
    });
  }, [tickets, filters, search]);

  // Queue controls (add, remove, clear)
  const addToQueue = (id) =>
    setQueue((prev) => (prev[id] ? prev : { ...prev, [id]: true }));

  const removeFromQueue = (id) =>
    setQueue((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });

  const clearQueue = () => setQueue({});

  // Main layout
  return (
    <section className="space-y-4">
      {/* Top filters */}
      <div className="grid gap-3 md:grid-cols-3">
        <StatusFilter
          value={filters.status}
          onChange={(v) => setFilters((f) => ({ ...f, status: v }))}
        />
        <PriorityFilter
          value={filters.priority}
          onChange={(v) => setFilters((f) => ({ ...f, priority: v }))}
        />
        <SearchBox value={search} onChange={setSearch} />
      </div>

      {/* Queue summary */}
      <MyQueueSummary
        tickets={tickets}
        queue={queue}
        onRemove={removeFromQueue}
        onClear={clearQueue}
      />

      {/* Loading, error, or empty messages */}
      <StatusMessage
        loading={loading}
        error={error}
        isEmpty={!loading && !error && visibleTickets.length === 0}
      />

      {/* Main ticket list */}
      <TicketList
        tickets={visibleTickets}
        queue={queue}
        onAddToQueue={addToQueue}
      />
    </section>
  );
}