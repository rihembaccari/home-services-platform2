import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "context/AuthContext";
import api from "services/api";

// UI
import MDBox from "components/MDBox";
import MDInput from "components/MDInput";
import MDButton from "components/MDButton";
import MDTypography from "components/MDTypography";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";

function LoginPage() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "USER",
  });

  const { setUser } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    // Clear any stale/invalid token on mount to avoid 403s
    const token = localStorage.getItem("token");
    if (token === "undefined" || token === "null") {
      console.log("Clearing stale token:", token);
      localStorage.removeItem("token");
    }
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    console.log("Login attempt with:", { username: form.username, role: form.role });

    try {
      const res = await api.post("/auth/login", {
        username: form.username,
        password: form.password,
      });

      console.log("Login successful, token received:", res.data.token);

      // Save user in context
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userRole", form.role);

      setUser({
        username: form.username,
        role: form.role,
        token: res.data.token,
      });

      console.log(
        "Navigating to:",
        form.role === "USER" ? "/user/post-issue" : "/professional/requests"
      );

      // Use window.location for a hard navigation to ensure it works
      if (form.role === "USER") {
        window.location.href = "/user/post-issue";
      } else {
        window.location.href = "/professional/requests";
      }
    } catch (err) {
      console.error("Login error:", err);
      alert("Invalid username, password or role selection");
    }
  };

  return (
    <Grid container justifyContent="center" alignItems="center" sx={{ height: "100vh" }}>
      <Grid item xs={11} sm={8} md={5} lg={4}>
        <Card sx={{ padding: 4 }}>
          <Typography variant="h4" textAlign="center" mb={3}>
            Login
          </Typography>

          <form onSubmit={handleLogin}>
            <MDBox mb={2}>
              <MDInput
                label="Username"
                fullWidth
                name="username"
                value={form.username}
                onChange={handleChange}
                variant="outlined"
                required
              />
            </MDBox>

            <MDBox mb={2}>
              <MDInput
                label="Password"
                type="password"
                fullWidth
                name="password"
                value={form.password}
                onChange={handleChange}
                variant="outlined"
                required
              />
            </MDBox>

            <MDBox mb={3}>
              <FormControl fullWidth variant="outlined">
                <InputLabel>Login as</InputLabel>
                <Select name="role" value={form.role} onChange={handleChange} label="Login as">
                  <MenuItem value="USER">User</MenuItem>
                  <MenuItem value="PROFESSIONAL">Professional</MenuItem>
                </Select>
              </FormControl>
            </MDBox>

            <MDButton type="submit" color="info" fullWidth variant="gradient">
              Sign In
            </MDButton>

            <MDBox mt={3} textAlign="center">
              <MDTypography variant="button" color="text">
                Don&apos;t have an account?{" "}
                <MDTypography
                  component="span"
                  variant="button"
                  color="info"
                  fontWeight="medium"
                  textGradient
                  sx={{ cursor: "pointer" }}
                  onClick={() => navigate("/authentication/sign-up")}
                >
                  Sign Up
                </MDTypography>
              </MDTypography>
            </MDBox>
          </form>
        </Card>
      </Grid>
    </Grid>
  );
}

export default LoginPage;
