import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Switch from "@mui/material/Switch";
import FormControlLabel from "@mui/material/FormControlLabel";
import Divider from "@mui/material/Divider";
import api from "services/api";

const samplePastIssues = [
  { id: 1, title: "Broken Faucet", date: "2025-06-18", status: "Resolved" },
  { id: 2, title: "Garden Cleanup", date: "2025-06-17", status: "In Progress" },
];

function UserProfileSettings() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [userData, setUserData] = useState({
    username: "",
    email: "",
    address: "",
  });

  React.useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/users/me");
        setUserData({
          username: res.data.username,
          email: res.data.email,
          address: res.data.address || "",
        });
      } catch (err) {
        console.error("Failed to fetch profile", err);
      }
    };
    fetchProfile();
  }, []);

  return (
    <Box
      sx={{
        maxWidth: 600,
        mx: "auto",
        p: 4,
        mt: 4,
        bgcolor: "#fff",
        boxShadow: 3,
        borderRadius: 2,
      }}
    >
      {/* Title */}
      <Typography variant="h4" gutterBottom>
        User Profile & Settings
      </Typography>

      <Divider sx={{ my: 2 }} />

      {/* Account Info */}
      <Typography variant="h6" gutterBottom>
        Account Details
      </Typography>
      <TextField
        fullWidth
        label="Name/Username"
        value={userData.username}
        InputProps={{ readOnly: true }}
        sx={{ mb: 2 }}
      />
      <TextField
        fullWidth
        label="Email"
        value={userData.email}
        InputProps={{ readOnly: true }}
        sx={{ mb: 3 }}
      />

      <Divider sx={{ my: 2 }} />

      {/* Past Issues */}
      <Typography variant="h6" gutterBottom>
        Past Posted Issues
      </Typography>
      <Box sx={{ mb: 3 }}>
        {samplePastIssues.map((issue) => (
          <Box
            key={issue.id}
            sx={{
              mb: 1,
              p: 1.5,
              border: "1px solid #ccc",
              borderRadius: 1,
              backgroundColor: "#f9f9f9",
            }}
          >
            <Typography>
              <strong>{issue.title}</strong> - {issue.date} ({issue.status})
            </Typography>
          </Box>
        ))}
      </Box>

      <Divider sx={{ my: 2 }} />

      {/* Password Change */}
      <Typography variant="h6" gutterBottom>
        Change Password
      </Typography>
      <TextField fullWidth label="Current Password" type="password" sx={{ mb: 2 }} />
      <TextField fullWidth label="New Password" type="password" sx={{ mb: 2 }} />
      <TextField fullWidth label="Confirm New Password" type="password" sx={{ mb: 3 }} />
      <Button variant="contained" color="primary" sx={{ mb: 3 }}>
        Update Password
      </Button>

      <Divider sx={{ my: 2 }} />

      {/* Notifications */}
      <FormControlLabel
        control={
          <Switch
            checked={notificationsEnabled}
            onChange={() => setNotificationsEnabled(!notificationsEnabled)}
          />
        }
        label="Enable Notifications"
      />
    </Box>
  );
}

export default UserProfileSettings;
