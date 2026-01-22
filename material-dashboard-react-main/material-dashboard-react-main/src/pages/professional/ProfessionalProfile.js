import React from "react";
import MDBox from "components/MDBox";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";

function ProfessionalProfile() {
  return (
    <MDBox pt={3}>
      <Card sx={{ p: 4 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>
          My Profile
        </Typography>
        <Typography>Profession: Electrician</Typography>
        <Typography>Address: Tunis, Tunisia</Typography>
        <Typography>Feedback: ⭐⭐⭐⭐☆ (4.0)</Typography>
      </Card>
    </MDBox>
  );
}

export default ProfessionalProfile;
