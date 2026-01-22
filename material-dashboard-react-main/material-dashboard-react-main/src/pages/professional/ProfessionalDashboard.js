// src/pages/ProfessionalDashboard.js
import React from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

const mockJobs = [
  {
    id: 1,
    title: "Fix Electrical Wiring",
    location: "123 Main St",
    description: "Lights flicker in living room.",
  },
  {
    id: 2,
    title: "Garden Maintenance",
    location: "456 Oak Ave",
    description: "Need lawn mowing and hedge trimming.",
  },
];

export default function ProfessionalDashboard() {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "calc(100vh - 64px)", // full viewport height minus navbar height
        pt: 4, // padding-top to add some space from navbar if needed
        px: 2, // padding left/right so content doesn't touch edges on small screens
      }}
    >
      <Card sx={{ maxWidth: 600, width: "100%" }}>
        <CardContent>
          <Typography variant="h4" gutterBottom textAlign="center">
            Professional Dashboard
          </Typography>

          <Typography variant="h6" gutterBottom>
            Incoming Jobs
          </Typography>
          <List>
            {mockJobs.map((job) => (
              <ListItem key={job.id} divider>
                <ListItemText
                  primary={job.title}
                  secondary={`${job.location} — ${job.description}`}
                />
                <Button variant="contained" color="success" sx={{ mr: 1, color: "white" }}>
                  Accept
                </Button>
                <Button variant="contained" color="error" sx={{ color: "white" }}>
                  Decline
                </Button>
              </ListItem>
            ))}
          </List>

          <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>
            Profile
          </Typography>
          <Typography>Name: John Doe</Typography>
          <Typography>Skills: Electrician, Gardener</Typography>
          <Typography>Address: 789 Pine St</Typography>
          <Button variant="contained" sx={{ mt: 2, color: "white" }}>
            Edit Profile
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
