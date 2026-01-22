import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Typography from "@mui/material/Typography";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";

import api from "services/api";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";

function IssueFeed() {
  const [issues, setIssues] = useState([]); // Start empty
  const [filter, setFilter] = useState("All");

  // Fetch issues from backend
  useEffect(() => {
    api.get("/issues")
      .then((res) => {
        setIssues(res.data);
      })
      .catch((err) => console.error("Error fetching issues:", err));
  }, []);

  const filteredIssues =
    filter === "All" ? issues : issues.filter((issue) => issue.status === filter);

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <Box
        display="flex"
        justifyContent="center"
        alignItems="flex-start"
        sx={{ padding: 3, minHeight: "100vh", backgroundColor: "#f5f5f5" }}
      >
        <Box sx={{ width: "100%", maxWidth: 1200, ml: "auto" }}>
          <Typography variant="h4" sx={{ mb: 3, textAlign: "center" }}>
            Issue Feed
          </Typography>

          {/* Filter Dropdown */}
          <Box sx={{ mb: 3, display: "flex", justifyContent: "flex-end" }}>
            <FormControl sx={{ width: 200 }}>
              <InputLabel id="filter-label">Filter</InputLabel>
              <Select
                labelId="filter-label"
                value={filter}
                label="Filter"
                onChange={(e) => setFilter(e.target.value)}
              >
                <MenuItem value="All">All</MenuItem>
                <MenuItem value="Open">Open</MenuItem>
                <MenuItem value="In Progress">In Progress</MenuItem>
                <MenuItem value="Resolved">Resolved</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {/* Issue Cards */}
          <Grid container spacing={2}>
            {filteredIssues.map((issue) => (
              <Grid item xs={12} md={6} lg={4} key={issue.id}>
                <Card sx={{ p: 2 }}>
                  <Typography variant="h6">{issue.title}</Typography>
                  <Typography variant="body2">{issue.description}</Typography>
                  <Typography variant="caption">Status: {issue.status || "Open"}</Typography>
                  <br />
                  <Typography variant="caption">Posted on: {issue.date || "Today"}</Typography>
                  <Box sx={{ mt: 2 }} display="flex" justifyContent="space-between">
                    <IconButton color="primary">
                      <EditIcon />
                    </IconButton>
                    <IconButton color="error">
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>
    </DashboardLayout>
  );
}

export default IssueFeed;
