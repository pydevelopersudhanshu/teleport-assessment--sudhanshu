'use client'
import { useState, useEffect } from "react";
import { Flight } from "../types/flight";
import {
  Box,
  Button,
  Switch,
  TextField,
  CircularProgress,
  Checkbox,
  Tooltip,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import EditIcon from "@mui/icons-material/Edit";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutlineRounded";
import AirplanemodeActiveIcon from "@mui/icons-material/AirplanemodeActive";
import dayjs from "dayjs";

interface Props {
  flight: Flight;
  onUpdate: (f: Flight) => void;
  onDelete: (id: string) => void;
  selected: boolean;
  onToggleSelect: (id: string) => void;
  style?: React.CSSProperties;
}

const DAY_LABELS = ["", "Mon", "Tue", "Wed", "Thr", "Fri", "Sat", "Sun"];

export default function FlightRow({
  flight,
  onUpdate,
  onDelete,
  selected,
  onToggleSelect,
  style,
}: Props) {
  const [edit, setEdit] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [local, setLocal] = useState(flight);

  useEffect(() => setLocal(flight), [flight]);

  const handleSave = async () => {
    setLoading(true);
    setError(false);
    try {
      await new Promise((res) => setTimeout(res, 700));
      onUpdate(local);
      setEdit(false);
    } catch {
      setLocal(flight);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      style={style}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        px: 2,
        minHeight: 56,
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <Checkbox
        checked={selected}
        onChange={() => onToggleSelect(flight.id)}
        size="small"
      />

      <Box sx={{ minWidth: 90 }}>
        <Box sx={{ color: "#52c4ff", fontWeight: 700 }}>
          {flight.flightNumber}
        </Box>
        <Box sx={{ fontSize: 10 }}>{flight.id}</Box>
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
        <Box>{flight.origin}</Box>
        <AirplanemodeActiveIcon sx={{ fontSize: 14 }} />
        <Box>{flight.destination}</Box>
      </Box>

      {/* TIMES */}
      {edit ? (
        <Box
          sx={{
            display: "flex",
            gap: 1,
            alignItems: "center",
            minWidth: 220,
          }}
        >
          <TextField
            type="time"
            value={local.std}
            onChange={(e) =>
              setLocal({ ...local, std: e.target.value })
            }
            size="small"
          />
          <TextField
            type="time"
            value={local.sta}
            onChange={(e) =>
              setLocal({ ...local, sta: e.target.value })
            }
            size="small"
          />
        </Box>
      ) : (
        <Box sx={{ minWidth: 130 }}>
          {flight.std} → {flight.sta}
        </Box>
      )}

      {/* DATES */}
      {edit ? (
        <Box
          sx={{
            display: "flex",
            gap: 1,
            minWidth: 280,
          }}
        >
          <DatePicker
            label="Start"
            value={dayjs(local.startDate)}
            onChange={(d) =>
              d &&
              setLocal({
                ...local,
                startDate: d.format("YYYY-MM-DD"),
              })
            }
            slotProps={{
              textField: {
                size: "small",
                sx: { width: 130 },
              },
            }}
          />

          <DatePicker
            label="End"
            value={dayjs(local.endDate)}
            onChange={(d) =>
              d &&
              setLocal({
                ...local,
                endDate: d.format("YYYY-MM-DD"),
              })
            }
            slotProps={{
              textField: {
                size: "small",
                sx: { width: 130 },
              },
            }}
          />
        </Box>
      ) : (
        <Box sx={{ minWidth: 180 }}>
          {flight.startDate} – {flight.endDate}
        </Box>
      )}

      <Box sx={{ display: "flex", gap: 0.5 }}>
        {[1, 2, 3, 4, 5, 6, 7].map((d) => (
          <Box key={d}>{DAY_LABELS[d]}</Box>
        ))}
      </Box>

      <Switch
        checked={flight.status === "Active"}
        onChange={() =>
          onUpdate({
            ...flight,
            status:
              flight.status === "Active" ? "Inactive" : "Active",
          })
        }
        size="small"
      />

      <Box sx={{ ml: "auto", display: "flex", gap: 1 }}>
        {error && <ErrorOutlineIcon color="error" />}
        {edit ? (
          <>
            <Button onClick={handleSave} size="small">
              {loading ? <CircularProgress size={14} /> : <CheckIcon />}
            </Button>
            <Button onClick={() => setEdit(false)} size="small">
              <CloseIcon />
            </Button>
          </>
        ) : (
          <>
            <Button onClick={() => setEdit(true)} size="small">
              <EditIcon />
            </Button>
            <Button onClick={() => onDelete(flight.id)} size="small">
              <DeleteOutlineIcon />
            </Button>
          </>
        )}
      </Box>
    </Box>
  );
}