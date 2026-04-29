import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  InputAdornment,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import SearchIcon from "@mui/icons-material/Search";
import { Dayjs } from "dayjs";

const daysOfWeek = [
  { label: "Mon", value: 1 },
  { label: "Tue", value: 2 },
  { label: "Wed", value: 3 },
  { label: "Thr", value: 4 },
  { label: "Fri", value: 5 },
  { label: "Sat", value: 6 },
  { label: "Sun", value: 7 },
];

export interface FiltersState {
  fromDate: Dayjs | null;
  toDate: Dayjs | null;
  days: number[];
  status: string;
  aoc: string;
  bodyType: string;
  search: string;
}

interface Props {
  filters: FiltersState;
  setFilters: (f: FiltersState) => void;
  aocOptions: string[];
  resultCount: number;
  totalCount: number;
}

export default function Filters({
  filters,
  setFilters,
  aocOptions,
  resultCount,
  totalCount,
}: Props) {
  const handleChange = (field: keyof FiltersState, value: unknown) => {
    setFilters({ ...filters, [field]: value });
  };

  const handleDayToggle = (day: number) => {
    setFilters({
      ...filters,
      days: filters.days.includes(day)
        ? filters.days.filter((d) => d !== day)
        : [...filters.days, day],
    });
  };

  const handleClear = () => {
    setFilters({
      fromDate: null,
      toDate: null,
      days: [],
      status: "",
      aoc: "",
      bodyType: "",
      search: "",
    });
  };

  const activeFilterCount = [
    filters.search,
    filters.status,
    filters.aoc,
    filters.bodyType,
    filters.fromDate,
    filters.toDate,
    filters.days.length > 0,
  ].filter(Boolean).length;

  const selectSx = {
    "& .MuiOutlinedInput-root": {
      borderRadius: "8px",
      background: "rgba(255,255,255,0.03)",
      "& fieldset": { borderColor: "rgba(255,255,255,0.12)" },
      "&:hover fieldset": { borderColor: "rgba(82,196,255,0.4)" },
      "&.Mui-focused fieldset": { borderColor: "#52c4ff" },
      "& input": { color: "#e8f4fd" },
      "& .MuiSvgIcon-root": { color: "rgba(82,196,255,0.6)" },
    },
    "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.4)" },
    "& .MuiInputLabel-root.Mui-focused": { color: "#52c4ff" },
    "& .MuiInputLabel-root.MuiFormLabel-filled": { color: "rgba(255,255,255,0.5)" },
  };

  return (
    <Box
      sx={{
        background: "rgba(10,18,35,0.95)",
        border: "1px solid rgba(82,196,255,0.15)",
        borderRadius: "16px",
        p: 2.5,
        mb: 2,
      }}
    >
      {/* Row 1 */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 1,
        }}
      >
        {/* ✅ FIXED Search */}
        <TextField
          placeholder="Search flight, origin, destination…"
          value={filters.search}
          onChange={(e) => handleChange("search", e.target.value)}
          size="small"
          sx={{
            minWidth: 260,
            flexGrow: 1,
          }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            },
          }}
        />

        {/* ✅ FIXED DatePickers */}
        <DatePicker
          label="From Date"
          value={filters.fromDate}
          onChange={(date) => handleChange("fromDate", date)}
          slotProps={{
            textField: {
              size: "small",
              sx: { minWidth: 150, ...selectSx },
            },
          }}
        />

        <DatePicker
          label="To Date"
          value={filters.toDate}
          onChange={(date) => handleChange("toDate", date)}
          slotProps={{
            textField: {
              size: "small",
              sx: { minWidth: 150, ...selectSx },
            },
          }}
        />

        {/* Dropdowns */}
        <FormControl sx={{ minWidth: 130 }} size="small">
          <InputLabel>Status</InputLabel>
          <Select
            value={filters.status}
            onChange={(e) => handleChange("status", e.target.value)}
            label="Status"
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="Active">Active</MenuItem>
            <MenuItem value="Inactive">Inactive</MenuItem>
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 100 }} size="small">
          <InputLabel>AOC</InputLabel>
          <Select
            value={filters.aoc}
            onChange={(e) => handleChange("aoc", e.target.value)}
            label="AOC"
          >
            <MenuItem value="">All</MenuItem>
            {aocOptions.map((aoc) => (
              <MenuItem key={aoc} value={aoc}>
                {aoc}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 145 }} size="small">
          <InputLabel>Body Type</InputLabel>
          <Select
            value={filters.bodyType}
            onChange={(e) => handleChange("bodyType", e.target.value)}
            label="Body Type"
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="narrow_body">Narrow Body</MenuItem>
            <MenuItem value="wide_body">Wide Body</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Row 2 */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 1,
          mt: 2,
        }}
      >
        <Box sx={{ display: "flex", gap: 1 }}>
          {daysOfWeek.map((d) => (
            <Box
              key={d.value}
              onClick={() => handleDayToggle(d.value)}
              sx={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                background: filters.days.includes(d.value)
                  ? "#52c4ff"
                  : "rgba(255,255,255,0.1)",
              }}
            >
              {d.label}
            </Box>
          ))}
        </Box>

        <Box sx={{ ml: "auto", display: "flex", alignItems: "center", gap: 1 }}>
          <Box>
            {resultCount} / {totalCount}
          </Box>

          {activeFilterCount > 0 && (
            <Button onClick={handleClear} size="small">
              Clear ({activeFilterCount})
            </Button>
          )}
        </Box>
      </Box>
    </Box>
  );
}