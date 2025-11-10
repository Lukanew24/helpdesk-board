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

  // Controlled inputs
  const [filters, setFilters] = useState({ status: 'All', priority: 'All' });
  const [search, setSearch] = useState('');

  // Queue map: { [id]: true }
  const [queue, setQueue] = useState({});

  // Fetch tickets once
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
    return () => { active = false; };
  }, []);

  // Live updates: every 6 to 10 seconds change a random ticket's status or priority
  useEffect(() => {
    if (tickets.length === 0) return;

    let active = true;
    let timer;

    const nextStatus = (s) => {
      if (s === 'Open') return Math.random() < 0.7 ? 'In Progress' : 'On Hold';
      if (s === 'In Progress') return Math.random() < 0.7 ? 'Resolved' : 'On Hold';
      if (s === 'On Hold') return 'In Progress';
      return 'Resolved'; // keep resolved resolved
    };

    const nextPriority = (p) => {
      const order = ['Low', 'Medium', 'High', 'Critical'];
      const i = order.indexOf(p);
      // 60% escalate, 40% de-escalate (bounded to range)
      const up = Math.random() < 0.6;
      const j = Math.min(order.length - 1, Math.max(0, i + (up ? 1 : -1)));
      return order[j];
    };

    const tick = () => {
      if (!active) return;

      setTickets((prev) => {
        if (!prev.length) return prev;
        const idx = Math.floor(Math.random() * prev.length);
        const t = prev[idx];
        const changeStatus = Math.random() < 0.5;

        const updated = {
          ...t,
          status: changeStatus ? nextStatus(t.status) : t.status,
          priority: !changeStatus ? nextPriority(t.priority) : t.priority,
          updatedAt: new Date().toISOString(),
        };

        const next = [...prev];
        next[idx] = updated;
        return next;
      });

      const delay = 6000 + Math.floor(Math.random() * 4001); // 6000–10000 ms
      timer = setTimeout(tick, delay);
    };

    // start loop
    timer = setTimeout(tick, 7000);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [tickets.length]);

  // Filter + search (derived)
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

  // Queue actions
  const addToQueue = (id) =>
    setQueue((prev) => (prev[id] ? prev : { ...prev, [id]: true }));

  const removeFromQueue = (id) =>
    setQueue((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });

  const clearQueue = () => setQueue({});

  // Layout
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

      {/* Messages */}
      <StatusMessage
        loading={loading}
        error={error}
        isEmpty={!loading && !error && visibleTickets.length === 0}
      />

      {/* Tickets */}
      <TicketList
        tickets={visibleTickets}
        queue={queue}
        onAddToQueue={addToQueue}
      />
    </section>
  );
}