import React from "react";
import { useNavigate } from "react-router-dom";
import { Box, Typography, Button, Grid, Paper } from "@mui/material";

function HomePage() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 4,
      }}
    >
      <Paper elevation={4} sx={{ padding: 6, maxWidth: 1000, width: "100%" }}>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h3" gutterBottom>
              Fix your home issues fast!
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
              Post your home maintenance issues and get matched with nearby, verified in minutes.
            </Typography>

            {/* Post Issue Button */}
            <Button
              variant="contained"
              color="primary"
              size="large"
              sx={{ mb: 2, mr: 2, color: "white !important" }}
              onClick={() => navigate("/user/post-issue")}
            >
              Post an Issue
            </Button>

            {/* View Issue Requests Button for Professionals */}
            <Button
              variant="contained"
              color="primary"
              size="large"
              sx={{ mb: 2, mr: 2, color: "white !important" }}
              onClick={() => navigate("/professional/requests")}
            >
              View Issue Requests
            </Button>

            {/* Sign In / Sign Up */}
            <Button
              variant="contained"
              color="primary"
              size="large"
              sx={{ color: "white !important" }}
              onClick={() => navigate("/login")}
            >
              Sign In / Sign Up
            </Button>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box>
              <Typography variant="h5" gutterBottom>
                Why choose us?
              </Typography>
              <ul>
                <li>
                  <Typography>📍 Location-based professional matching</Typography>
                </li>
                <li>
                  <Typography>✅ Verified experts only</Typography>
                </li>
                <li>
                  <Typography>⚡ Fast response times</Typography>
                </li>
              </ul>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}

export default HomePage;
