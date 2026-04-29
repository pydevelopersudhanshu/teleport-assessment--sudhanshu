import { useState, useMemo } from "react";
import { Flight } from "../types/flight";
import { FiltersState } from "../components/Filters";
import dayjs from "dayjs";

export function useFlights(initialData: Flight[]) {
  const [flights, setFlights] = useState<Flight[]>(initialData);
  const [filters, setFilters] = useState<FiltersState>({
    fromDate: null,
    toDate: null,
    days: [],
    status: "",
    aoc: "",
    bodyType: "",
    search: "",
  });
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const aocOptions = useMemo(
    () => [...new Set(initialData.map((f) => f.aoc))].sort(),
    [initialData],
  );

  const filtered = useMemo(() => {
    return flights.filter((f) => {
      // Search
      if (filters.search) {
        const q = filters.search.toLowerCase();
        if (
          !f.flightNumber.toLowerCase().includes(q) &&
          !f.origin.toLowerCase().includes(q) &&
          !f.destination.toLowerCase().includes(q)
        )
          return false;
      }

      // Status
      if (filters.status && f.status !== filters.status) return false;

      // AOC
      if (filters.aoc && f.aoc !== filters.aoc) return false;

      // Body type
      if (filters.bodyType && f.bodyType !== filters.bodyType) return false;

      // Days of operation
      if (filters.days.length > 0) {
        const hasDay = filters.days.some((d) => f.daysOfOperation.includes(d));
        if (!hasDay) return false;
      }

      // Date range overlap
      if (filters.fromDate || filters.toDate) {
        const fStart = dayjs(f.startDate);
        const fEnd = dayjs(f.endDate);
        if (filters.fromDate && fEnd.isBefore(filters.fromDate)) return false;
        if (filters.toDate && fStart.isAfter(filters.toDate)) return false;
      }

      return true;
    });
  }, [flights, filters]);

  const updateFlight = (updated: Flight) => {
    setFlights((prev) => prev.map((f) => (f.id === updated.id ? updated : f)));
  };

  const deleteFlight = (id: string) => {
    setFlights((prev) => prev.filter((f) => f.id !== id));
    setSelected((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const deleteSelected = () => {
    setFlights((prev) => prev.filter((f) => !selected.has(f.id)));
    setSelected(new Set());
  };

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selected.size === filtered.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(filtered.map((f) => f.id)));
    }
  };

  return {
    flights,
    filtered,
    filters,
    setFilters,
    aocOptions,
    selected,
    toggleSelect,
    toggleSelectAll,
    updateFlight,
    deleteFlight,
    deleteSelected,
  };
}
