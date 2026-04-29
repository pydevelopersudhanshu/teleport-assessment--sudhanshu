import flightsData from "../constants/flights.json";
import FlightTable from "../components/FlightTable";
import { Flight } from "../types/flight";
import Head from "next/head";
import { Box, Typography } from "@mui/material";
import AirplanemodeActiveIcon from "@mui/icons-material/AirplanemodeActive";

export default function Home() {
  const flights: Flight[] = flightsData.flights as Flight[];

  return (
    <>
      <Head>
        <title>Teleport Flights — Schedule Management</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500;600;700&family=Syne:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </Head>

      <Box
        sx={{
          minHeight: "100vh",
          background: "#060d1a",
          backgroundImage: `
            radial-gradient(ellipse 80% 50% at 50% -10%, rgba(82,196,255,0.08) 0%, transparent 60%),
            radial-gradient(ellipse 40% 30% at 80% 60%, rgba(82,196,255,0.04) 0%, transparent 50%)
          `,
          display: "flex",
          flexDirection: "column",
          height: "100vh",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <Box
          sx={{
            px: 3,
            py: 2,
            borderBottom: "1px solid rgba(82,196,255,0.1)",
            display: "flex",
            alignItems: "center",
            gap: 2,
            flexShrink: 0,
            background: "rgba(6,13,26,0.8)",
            backdropFilter: "blur(12px)",
          }}
        >
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: "10px",
              background: "linear-gradient(135deg, #52c4ff 0%, #1a6fa8 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <AirplanemodeActiveIcon sx={{ fontSize: 20, color: "#060d1a" }} />
          </Box>

          <Box>
            <Typography
              sx={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: "18px",
                color: "#e8f4fd",
                letterSpacing: "-0.02em",
                lineHeight: 1,
              }}
            >
              TELEPORT
            </Typography>
            <Typography
              sx={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "10px",
                color: "rgba(82,196,255,0.6)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
              }}
            >
              Flight Schedule Management
            </Typography>
          </Box>

          <Box sx={{ ml: "auto", display: "flex", gap: 3 }}>
            {[
              { label: "Total Flights", value: flights.length },
              {
                label: "Active",
                value: flights.filter((f) => f.status === "Active").length,
              },
              {
                label: "Routes",
                value: new Set(flights.map((f) => `${f.origin}-${f.destination}`)).size,
              },
            ].map((stat) => (
              <Box key={stat.label} sx={{ textAlign: "right" }}>
                <Box
                  sx={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: "20px",
                    color: "#52c4ff",
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </Box>
                <Box
                  sx={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: "9px",
                    color: "rgba(255,255,255,0.3)",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    mt: 0.3,
                  }}
                >
                  {stat.label}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Main content */}
        <Box
          sx={{
            flex: 1,
            px: 3,
            py: 2,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <FlightTable initialData={flights} />
        </Box>
      </Box>
    </>
  );
}
