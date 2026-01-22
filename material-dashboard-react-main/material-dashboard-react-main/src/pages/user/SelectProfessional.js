import React from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import MDBox from "components/MDBox";
import MDButton from "components/MDButton";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Rating from "@mui/material/Rating";
import Icon from "@mui/material/Icon";

const professionals = [
  {
    id: 1,
    name: "John Doe",
    skills: "Electrician, Wiring, Installation",
    experience: "5 years",
    distance: "2.4 km",
    rating: 4.5,
  },
  {
    id: 2,
    name: "Sarah Smith",
    skills: "Plumbing, Pipe Fitting, Maintenance",
    experience: "7 years",
    distance: "1.8 km",
    rating: 4.8,
  },
];

const SelectProfessional = () => {
  const navigate = useNavigate();

  const handleSelect = (professionalId) => {
    console.log("Selected professional:", professionalId);
    navigate("/user/payment");
  };

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <MDBox pt={3} px={2}>
        <Typography variant="h4" mb={3}>
          Choose a Professional
        </Typography>
        <Grid container spacing={3}>
          {professionals.map((pro) => (
            <Grid item xs={12} md={6} key={pro.id}>
              <Card sx={{ p: 3 }}>
                <Typography variant="h6">{pro.name}</Typography>
                <Typography variant="body2" mt={1}>
                  <strong>Skills:</strong> {pro.skills}
                </Typography>
                <Typography variant="body2">
                  <strong>Experience:</strong> {pro.experience}
                </Typography>
                <Typography variant="body2">
                  <strong>Distance:</strong> {pro.distance}
                </Typography>
                <MDBox mt={1} display="flex" alignItems="center">
                  <Icon color="warning">star</Icon>
                  <Rating
                    name="read-only"
                    value={pro.rating}
                    precision={0.1}
                    readOnly
                    size="small"
                  />
                  <Typography variant="caption" ml={1}>
                    {pro.rating} / 5
                  </Typography>
                </MDBox>
                <MDBox mt={2}>
                  <MDButton
                    variant="gradient"
                    color="info"
                    fullWidth
                    onClick={() => handleSelect(pro.id)}
                  >
                    Request This Professional
                  </MDButton>
                </MDBox>
              </Card>
            </Grid>
          ))}
        </Grid>
      </MDBox>
    </DashboardLayout>
  );
};

export default SelectProfessional;
