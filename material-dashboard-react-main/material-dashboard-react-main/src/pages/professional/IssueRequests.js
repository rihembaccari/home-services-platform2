import React, { useEffect, useState } from "react";
import api from "services/api";
import MDBox from "components/MDBox";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";

function Requests() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    api
      .get("/issues")
      .then((res) => setRequests(res.data))
      .catch(() => alert("Failed to load issues"));
  }, []);

  const handleAccept = async (id) => {
    try {
      await api.put(`/issues/${id}/assign/1`);
      alert("Request accepted");
    } catch {
      alert("Error assigning professional");
    }
  };

  const handleReject = async (id) => {
    try {
      await api.delete(`/issues/${id}`);
      setRequests(requests.filter((r) => r.id !== id));
    } catch {
      alert("Error deleting request");
    }
  };

  return (
    <MDBox pt={10} display="flex" justifyContent="center">
      <Card sx={{ p: 4, maxWidth: 600, width: "100%" }}>
        <Typography variant="h5" mb={3} sx={{ color: "white" }}>
          Service Requests
        </Typography>

        {requests.map((req) => (
          <Box
            key={req.id}
            sx={{
              border: "1px solid #ddd",
              p: 2,
              mb: 2,
              backgroundColor: "#333",
            }}
          >
            <Typography variant="h6" sx={{ color: "white" }}>
              {req.title}
            </Typography>
            <Typography sx={{ color: "white" }}>{req.description}</Typography>
            <Typography variant="caption" sx={{ color: "#ccc" }}>
              Status: {req.status}
            </Typography>

            <MDBox mt={2}>
              <Button
                variant="contained"
                color="success"
                onClick={() => handleAccept(req.id)}
                sx={{ mr: 1, color: "white" }}
              >
                Accept
              </Button>
              <Button
                variant="contained"
                color="error"
                onClick={() => handleReject(req.id)}
                sx={{ color: "white" }}
              >
                Reject
              </Button>
            </MDBox>
          </Box>
        ))}
      </Card>
    </MDBox>
  );
}

export default Requests;
