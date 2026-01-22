import React from "react";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import MDBox from "components/MDBox";
import MDButton from "components/MDButton";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";

const PaymentPage = () => {
  const handlePay = () => {
    alert("Payment Successful!");
    // Optional: POST payment to backend
  };

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <MDBox pt={3}>
        <Card sx={{ p: 3 }}>
          <Typography variant="h5" mb={2}>
            Payment
          </Typography>
          <Typography mb={2}>Total: 50 TND</Typography>
          <MDButton onClick={handlePay} variant="gradient" color="success" fullWidth>
            Pay Now
          </MDButton>
        </Card>
      </MDBox>
    </DashboardLayout>
  );
};

export default PaymentPage;
