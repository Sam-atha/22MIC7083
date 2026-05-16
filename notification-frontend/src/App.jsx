// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App

import { useEffect, useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Card,
  CardContent,
  Grid,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Badge,
  Tabs,
  Tab,
  Box,
  Button,
} from "@mui/material";

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzYW1hdGhhLjIybWljNzA4M0B2aXRhcHN0dWRlbnQuYWMuaW4iLCJleHAiOjE3Nzg5MzQyNzEsImlhdCI6MTc3ODkzMzM3MSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjI0M2E2MjRjLTFkZTQtNGQyMC1hNGI0LWZlMDcwYWI5YjQxYyIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InNhbWF0aGEgdmVsYWdhbmEiLCJzdWIiOiI5NWUyYmJmOS01NzJjLTRmMDEtYTUxNS04NDgxMDc2M2M0ZWUifSwiZW1haWwiOiJzYW1hdGhhLjIybWljNzA4M0B2aXRhcHN0dWRlbnQuYWMuaW4iLCJuYW1lIjoic2FtYXRoYSB2ZWxhZ2FuYSIsInJvbGxObyI6IjIybWljNzA4MyIsImFjY2Vzc0NvZGUiOiJTZkZ1V2ciLCJjbGllbnRJRCI6Ijk1ZTJiYmY5LTU3MmMtNGYwMS1hNTE1LTg0ODEwNzYzYzRlZSIsImNsaWVudFNlY3JldCI6IktyZGNmcXB3Wkd5S3BqcWUifQ.jErt5vviXKx3qwz_brzGzlvI5lRUgoXO4mRh-AqJW8E";

const priorityOrder = {
  Placement: 1,
  Result: 2,
  Event: 3,
};

export default function App() {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("All");
  const [tab, setTab] = useState(0);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await fetch(
  "/api/notifications",
  {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
);

      const data = await response.json();

      if (data.notifications) {
        const viewed =
          JSON.parse(localStorage.getItem("viewedNotifications")) || [];

        const updated = data.notifications.map((n) => ({
          ...n,
          viewed: viewed.includes(n.ID),
        }));

        setNotifications(updated);
      }
    } catch (err) {
     console.log("Fetch error:", err);
alert("Failed to fetch notifications. Check token or CORS.");
    }
  };

  const markViewed = (id) => {
    const viewed =
      JSON.parse(localStorage.getItem("viewedNotifications")) || [];

    if (!viewed.includes(id)) {
      viewed.push(id);
      localStorage.setItem(
        "viewedNotifications",
        JSON.stringify(viewed)
      );
    }

    setNotifications((prev) =>
      prev.map((n) =>
        n.ID === id ? { ...n, viewed: true } : n
      )
    );
  };

  const filteredNotifications = notifications.filter((n) =>
    filter === "All" ? true : n.Type === filter
  );

  const priorityNotifications = [...filteredNotifications]
    .sort((a, b) => {
      return (
        priorityOrder[a.Type] - priorityOrder[b.Type]
      );
    })
    .slice(0, 10);

  const displayNotifications =
    tab === 0
      ? filteredNotifications
      : priorityNotifications;

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">
            Campus Notification System
          </Typography>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4 }}>
        <Tabs
          value={tab}
          onChange={(e, value) => setTab(value)}
          centered
        >
          <Tab label="All Notifications" />
          <Tab label="Priority Notifications" />
        </Tabs>

        <Box sx={{ mt: 3, mb: 3 }}>
          <FormControl fullWidth>
            <InputLabel>Filter Type</InputLabel>

            <Select
              value={filter}
              label="Filter Type"
              onChange={(e) => setFilter(e.target.value)}
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Placement">
                Placement
              </MenuItem>
              <MenuItem value="Result">
                Result
              </MenuItem>
              <MenuItem value="Event">Event</MenuItem>
            </Select>
          </FormControl>
        </Box>

        <Grid container spacing={3}>
          {displayNotifications.map((notification) => (
            <Grid item xs={12} md={6} key={notification.ID}>
              <Card
                onClick={() =>
                  markViewed(notification.ID)
                }
                sx={{
                  cursor: "pointer",
                  border: notification.viewed
                    ? "1px solid #ccc"
                    : "2px solid #1976d2",
                }}
              >
                <CardContent>
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <Chip
                      label={notification.Type}
                      color={
                        notification.Type === "Placement"
                          ? "success"
                          : notification.Type === "Result"
                          ? "warning"
                          : "primary"
                      }
                    />

                    {!notification.viewed && (
                      <Badge
                        badgeContent="NEW"
                        color="error"
                      />
                    )}
                  </Box>

                  <Typography
                    variant="h6"
                    sx={{ mt: 2 }}
                  >
                    {notification.Message}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 1 }}
                  >
                    {notification.Timestamp}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
}