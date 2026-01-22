import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Rating from "@mui/material/Rating";
import Chip from "@mui/material/Chip";

// ✅ Mock professional data
const professionalData = {
  name: "John Doe",
  skills: ["Plumbing", "Electrical", "Gardening"],
  experience: "5 years of hands-on experience in home services",
  distanceKm: 3.4,
  rating: 4.5,
  reviewsCount: 28,
};

function ProfessionalProfile() {
  return (
    <Box
      sx={{
        maxWidth: 600,
        mx: "auto",
        my: 4,
        p: 4,
        bgcolor: "#fff",
        borderRadius: 2,
        boxShadow: 3,
      }}
    >
      <Typography variant="h4" gutterBottom>
        {professionalData.name}
      </Typography>

      <Typography variant="subtitle1" gutterBottom>
        Skills:
      </Typography>
      <Box sx={{ mb: 2 }}>
        {professionalData.skills.map((skill, index) => (
          <Chip key={index} label={skill} sx={{ mr: 1, mb: 1 }} />
        ))}
      </Box>

      <Typography variant="body1" paragraph>
        {professionalData.experience}
      </Typography>

      <Typography variant="body2" color="text.secondary" gutterBottom>
        📍 Distance from you: {professionalData.distanceKm} km
      </Typography>

      {/* ✅ Fixed Rating and Reviews Section */}
      <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
        <Rating
          name="read-only-rating"
          value={Number(professionalData.rating)}
          precision={0.5}
          readOnly
        />
        <Typography variant="body2" sx={{ ml: 1 }}>
          {professionalData.rating} ({professionalData.reviewsCount} reviews)
        </Typography>
      </Box>

      <Button variant="contained" color="primary">
        Contact / Request Service
      </Button>
    </Box>
  );
}

export default ProfessionalProfile;
