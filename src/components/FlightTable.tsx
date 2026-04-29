'use client'
import { useState, useCallback, useMemo } from "react";
import { Flight } from "../types/flight";
import { useFlights } from "../hooks/useflights";
import Filters from "./Filters";
import FlightRow from "./FlightRow";
import {
  Box,
  Button,
  Checkbox,
  Typography,
  Select,
  MenuItem,
  IconButton,
} from "@mui/material";
import DeleteSweepIcon from "@mui/icons-material/DeleteSweep";
import AirplanemodeActiveIcon from "@mui/icons-material/AirplanemodeActive";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import KeyboardDoubleArrowLeftIcon from "@mui/icons-material/KeyboardDoubleArrowLeft";
import KeyboardDoubleArrowRightIcon from "@mui/icons-material/KeyboardDoubleArrowRight";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";

interface Props {
  initialData: Flight[];
}

type SortKey = "flightNumber" | "origin" | "destination" | "std" | "status" | null;

const ROWS_PER_PAGE_OPTIONS = [10, 25, 50, 100];

const HEADER_COLS: { label: string; width: number; sortKey?: SortKey }[] = [
  { label: "Flight", width: 90, sortKey: "flightNumber" },
  { label: "Route", width: 130, sortKey: "origin" },
  { label: "AOC", width: 48 },
  { label: "Body", width: 90 },
  { label: "Times", width: 130, sortKey: "std" },
  { label: "Dates", width: 180 },
  { label: "Days", width: 140 },
  { label: "Status", width: 90, sortKey: "status" },
];

export default function FlightTable({ initialData }: Props) {
  const {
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
    flights,
  } = useFlights(initialData);

  const [sortKey, setSortKey] = useState<SortKey>(null);
  const [sortAsc, setSortAsc] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(25);

  // Reset page whenever filters change
  const handleSetFilters = useCallback(
    (f: Parameters<typeof setFilters>[0]) => {
      setFilters(f);
      setPage(0);
    },
    [setFilters]
  );

  const handleSort = (key: SortKey) => {
    if (!key) return;
    if (sortKey === key) setSortAsc((a) => !a);
    else { setSortKey(key); setSortAsc(true); }
    setPage(0);
  };

  const sorted = useMemo(() => {
    if (!sortKey) return filtered;
    return [...filtered].sort((a, b) => {
      const va = (a[sortKey as keyof Flight] ?? "") as string;
      const vb = (b[sortKey as keyof Flight] ?? "") as string;
      return sortAsc ? va.localeCompare(vb) : vb.localeCompare(va);
    });
  }, [filtered, sortKey, sortAsc]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / rowsPerPage));
  const safePage = Math.min(page, totalPages - 1);
  const pageRows = useMemo(
    () => sorted.slice(safePage * rowsPerPage, safePage * rowsPerPage + rowsPerPage),
    [sorted, safePage, rowsPerPage]
  );

  const allPageSelected = pageRows.length > 0 && pageRows.every((f) => selected.has(f.id));
  const somePageSelected = pageRows.some((f) => selected.has(f.id)) && !allPageSelected;

  const togglePageSelectAll = () => {
    if (allPageSelected) {
      pageRows.forEach((f) => selected.has(f.id) && toggleSelect(f.id));
    } else {
      pageRows.forEach((f) => !selected.has(f.id) && toggleSelect(f.id));
    }
  };

  const iconBtnSx = {
    color: "rgba(255,255,255,0.4)",
    borderRadius: "6px",
    p: 0.5,
    "&:hover": { color: "#52c4ff", background: "rgba(82,196,255,0.08)" },
    "&.Mui-disabled": { color: "rgba(255,255,255,0.12)" },
  };

  // Build page number list with ellipsis
  const pageNumbers = useMemo(() => {
    const items: (number | "…")[] = [];
    const all = Array.from({ length: totalPages }, (_, i) => i).filter(
      (i) => Math.abs(i - safePage) <= 2 || i === 0 || i === totalPages - 1
    );
    all.forEach((i, idx) => {
      if (idx > 0 && i - (all[idx - 1] as number) > 1) items.push("…");
      items.push(i);
    });
    return items;
  }, [totalPages, safePage]);

  return (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Filters
        filters={filters}
        setFilters={handleSetFilters}
        aocOptions={aocOptions}
        resultCount={filtered.length}
        totalCount={flights.length}
      />

      {/* Table card */}
      <Box
        sx={{
          flex: 1,
          background: "rgba(10,18,35,0.95)",
          border: "1px solid rgba(82,196,255,0.15)",
          borderRadius: "16px",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          minHeight: 0,
        }}
      >
        {/* Bulk action bar */}
        {selected.size > 0 && (
          <Box
            sx={{
              px: 2, py: 1,
              background: "rgba(82,196,255,0.08)",
              borderBottom: "1px solid rgba(82,196,255,0.15)",
              display: "flex", alignItems: "center", gap: 2,
            }}
          >
            <Typography sx={{ fontFamily: "'DM Mono', monospace", fontSize: "12px", color: "#52c4ff", fontWeight: 600 }}>
              {selected.size} selected
            </Typography>
            <Button
              onClick={deleteSelected}
              startIcon={<DeleteSweepIcon sx={{ fontSize: "16px !important" }} />}
              size="small"
              sx={{
                fontSize: "11px", fontFamily: "'DM Mono', monospace",
                color: "#f87171", border: "1px solid rgba(248,113,113,0.3)",
                borderRadius: "8px", px: 1.5, textTransform: "none",
                "&:hover": { background: "rgba(248,113,113,0.08)", borderColor: "rgba(248,113,113,0.6)" },
              }}
            >
              Delete Selected
            </Button>
          </Box>
        )}

        {/* Table header */}
        <Box
          sx={{
            display: "flex", alignItems: "center", gap: 1.5,
            px: 2, py: 1,
            borderBottom: "1px solid rgba(255,255,255,0.07)",
            background: "rgba(255,255,255,0.02)",
            flexShrink: 0,
          }}
        >
          <Checkbox
            indeterminate={somePageSelected}
            checked={allPageSelected}
            onChange={togglePageSelectAll}
            size="small"
            sx={{
              p: 0.5, flexShrink: 0,
              color: "rgba(255,255,255,0.2)",
              "&.Mui-checked, &.MuiCheckbox-indeterminate": { color: "#52c4ff" },
            }}
          />

          {HEADER_COLS.map((col) => (
            <Box
              key={col.label}
              onClick={() => handleSort(col.sortKey ?? null)}
              sx={{
                minWidth: col.width, flexShrink: 0,
                fontSize: "10px", fontFamily: "'DM Mono', monospace", fontWeight: 700,
                color: sortKey === col.sortKey ? "#52c4ff" : "rgba(255,255,255,0.35)",
                letterSpacing: "0.1em", textTransform: "uppercase",
                cursor: col.sortKey ? "pointer" : "default",
                display: "flex", alignItems: "center", gap: 0.3,
                userSelect: "none",
                "&:hover": col.sortKey ? { color: "rgba(82,196,255,0.8)" } : {},
                transition: "color 0.15s",
              }}
            >
              {col.label}
              {col.sortKey && sortKey === col.sortKey && (
                sortAsc
                  ? <ArrowUpwardIcon sx={{ fontSize: 10 }} />
                  : <ArrowDownwardIcon sx={{ fontSize: 10 }} />
              )}
            </Box>
          ))}

          <Box
            sx={{
              ml: "auto", flexShrink: 0,
              fontSize: "10px", fontFamily: "'DM Mono', monospace", fontWeight: 700,
              color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", textTransform: "uppercase",
            }}
          >
            Actions
          </Box>
        </Box>

        {/* Rows */}
        <Box sx={{ flex: 1, overflowY: "auto", minHeight: 0 }}>
          {pageRows.length === 0 ? (
            <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: 300, gap: 2 }}>
              <AirplanemodeActiveIcon sx={{ fontSize: 48, color: "rgba(82,196,255,0.2)", transform: "rotate(45deg)" }} />
              <Typography sx={{ fontFamily: "'DM Mono', monospace", color: "rgba(255,255,255,0.25)", fontSize: "14px" }}>
                No flights match your filters
              </Typography>
            </Box>
          ) : (
            pageRows.map((flight) => (
              <FlightRow
                key={flight.id}
                flight={flight}
                onUpdate={updateFlight}
                onDelete={deleteFlight}
                selected={selected.has(flight.id)}
                onToggleSelect={toggleSelect}
              />
            ))
          )}
        </Box>

        {/* ── Pagination footer ── */}
        <Box
          sx={{
            flexShrink: 0,
            display: "flex", alignItems: "center", justifyContent: "space-between",
            flexWrap: "wrap", gap: 1,
            px: 2, py: 1.2,
            borderTop: "1px solid rgba(255,255,255,0.07)",
            background: "rgba(255,255,255,0.015)",
          }}
        >
          {/* Rows per page */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Typography sx={{ fontFamily: "'DM Mono', monospace", fontSize: "11px", color: "rgba(255,255,255,0.3)", letterSpacing: "0.04em", whiteSpace: "nowrap" }}>
              Rows per page
            </Typography>
            <Select
              value={rowsPerPage}
              onChange={(e) => { setRowsPerPage(Number(e.target.value)); setPage(0); }}
              size="small"
              sx={{
                fontFamily: "'DM Mono', monospace", fontSize: "11px",
                color: "#e8f4fd", height: 28,
                "& .MuiOutlinedInput-notchedOutline": { borderColor: "rgba(255,255,255,0.1)" },
                "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "rgba(82,196,255,0.3)" },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#52c4ff" },
                "& .MuiSvgIcon-root": { color: "rgba(255,255,255,0.4)" },
                "& .MuiSelect-select": { py: 0.4, px: 1 },
              }}
              MenuProps={{
                slotProps: {
                  paper: {
                    sx: {
                      background: "#0d1929",
                      border: "1px solid rgba(82,196,255,0.15)",
                      "& .MuiMenuItem-root": {
                        fontFamily: "'DM Mono', monospace", fontSize: "11px", color: "#e8f4fd",
                        "&:hover": { background: "rgba(82,196,255,0.08)" },
                        "&.Mui-selected": { background: "rgba(82,196,255,0.12)" },
                      },
                    },
                  },
                },
              }}
            >
              {ROWS_PER_PAGE_OPTIONS.map((n) => (
                <MenuItem key={n} value={n}>{n}</MenuItem>
              ))}
            </Select>
          </Box>

          {/* Page navigation */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            {/* Range label */}
            <Typography sx={{ fontFamily: "'DM Mono', monospace", fontSize: "11px", color: "rgba(255,255,255,0.3)", mr: 1, whiteSpace: "nowrap" }}>
              <span style={{ color: "#52c4ff" }}>
                {sorted.length === 0 ? 0 : safePage * rowsPerPage + 1}
                –
                {Math.min((safePage + 1) * rowsPerPage, sorted.length)}
              </span>
              {" of "}
              <span style={{ color: "rgba(255,255,255,0.55)" }}>{sorted.length}</span>
            </Typography>

            <IconButton onClick={() => setPage(0)} disabled={safePage === 0} size="small" sx={iconBtnSx}>
              <KeyboardDoubleArrowLeftIcon sx={{ fontSize: 15 }} />
            </IconButton>
            <IconButton onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={safePage === 0} size="small" sx={iconBtnSx}>
              <KeyboardArrowLeftIcon sx={{ fontSize: 15 }} />
            </IconButton>

            {/* Page pills */}
            <Box sx={{ display: "flex", gap: 0.4, mx: 0.5 }}>
              {pageNumbers.map((item, idx) =>
                item === "…" ? (
                  <Typography key={`e-${idx}`} sx={{ fontFamily: "'DM Mono', monospace", fontSize: "11px", color: "rgba(255,255,255,0.2)", px: 0.3, lineHeight: "24px" }}>
                    …
                  </Typography>
                ) : (
                  <Box
                    key={item}
                    onClick={() => setPage(item as number)}
                    sx={{
                      width: 24, height: 24, borderRadius: "6px",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      cursor: "pointer",
                      fontFamily: "'DM Mono', monospace", fontSize: "11px", fontWeight: 600,
                      background: safePage === item
                        ? "linear-gradient(135deg, #52c4ff 0%, #1a8fd1 100%)"
                        : "transparent",
                      color: safePage === item ? "#060d1a" : "rgba(255,255,255,0.4)",
                      border: safePage === item ? "none" : "1px solid rgba(255,255,255,0.08)",
                      transition: "all 0.15s ease",
                      "&:hover": safePage !== item
                        ? { background: "rgba(82,196,255,0.08)", color: "#52c4ff", borderColor: "rgba(82,196,255,0.3)" }
                        : {},
                    }}
                  >
                    {(item as number) + 1}
                  </Box>
                )
              )}
            </Box>

            <IconButton onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))} disabled={safePage >= totalPages - 1} size="small" sx={iconBtnSx}>
              <KeyboardArrowRightIcon sx={{ fontSize: 15 }} />
            </IconButton>
            <IconButton onClick={() => setPage(totalPages - 1)} disabled={safePage >= totalPages - 1} size="small" sx={iconBtnSx}>
              <KeyboardDoubleArrowRightIcon sx={{ fontSize: 15 }} />
            </IconButton>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
