import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// Material Dashboard 2 React components
import MDBox from "components/MDBox";
import MDInput from "components/MDInput";
import MDButton from "components/MDButton";

// @mui material components
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import Typography from "@mui/material/Typography";

// API
import api from "services/api";

// Layout component
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";

function PostIssue() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
    files: [],
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setForm((prev) => ({ ...prev, files: Array.from(e.target.files) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    if (!form.title || !form.description || !form.category || !form.location) {
      alert("Please fill in all required fields");
      return;
    }

    // Create JSON object for request
    const issueData = {
      title: form.title,
      description: form.description,
      category: form.category,
      location: form.location,
    };

    try {
      const response = await api.post("/issues", issueData);
      console.log("Issue submitted successfully:", response.data);
      alert("Issue submitted!");
      navigate("/user/issue-feed");
    } catch (error) {
      console.error("Error submitting issue:", error);
      console.error("Error response:", error.response?.data);
      alert("Failed to submit issue: " + (error.response?.data?.message || error.message));
    }
  };

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <MDBox mt={4}>
        <Grid container justifyContent="center">
          <Grid item xs={12} md={8} lg={6}>
            <Card sx={{ p: 4 }}>
              <Typography variant="h5" fontWeight="bold" gutterBottom>
                Post a Home Issue
              </Typography>
              <form onSubmit={handleSubmit}>
                <MDBox mb={3}>
                  <MDInput
                    label="Issue Title"
                    name="title"
                    fullWidth
                    value={form.title}
                    onChange={handleChange}
                  />
                </MDBox>

                <MDBox mb={3}>
                  <MDInput
                    label="Description"
                    name="description"
                    multiline
                    rows={4}
                    fullWidth
                    value={form.description}
                    onChange={handleChange}
                  />
                </MDBox>

                <MDBox mb={3}>
                  <FormControl fullWidth>
                    <InputLabel id="category-label">Category</InputLabel>
                    <Select
                      labelId="category-label"
                      id="category"
                      name="category"
                      value={form.category}
                      label="Category"
                      onChange={handleChange}
                    >
                      <MenuItem value="plumbing">Plumbing</MenuItem>
                      <MenuItem value="electricity">Electricity</MenuItem>
                      <MenuItem value="gardening">Gardening</MenuItem>
                      <MenuItem value="cleaning">Cleaning</MenuItem>
                    </Select>
                  </FormControl>
                </MDBox>

                <MDBox mb={3}>
                  <MDInput
                    label="Your Location"
                    name="location"
                    fullWidth
                    value={form.location}
                    onChange={handleChange}
                  />
                </MDBox>

                <MDBox mb={3}>
                  <Typography variant="body2" fontWeight="medium" mb={1}>
                    Upload Images
                  </Typography>
                  <label htmlFor="file-upload">
                    <MDButton variant="outlined" color="info" component="span">
                      Choose Files
                    </MDButton>
                    <input
                      id="file-upload"
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleFileChange}
                      style={{ display: "none" }}
                    />
                  </label>
                  {form.files.length > 0 && (
                    <Typography variant="caption" display="block" mt={1}>
                      {form.files.map((file) => file.name).join(", ")}
                    </Typography>
                  )}
                </MDBox>

                <MDBox mt={4}>
                  <MDButton type="submit" variant="gradient" color="info" fullWidth>
                    Submit Issue
                  </MDButton>
                </MDBox>
              </form>
            </Card>
          </Grid>
        </Grid>
      </MDBox>
    </DashboardLayout>
  );
}

export default PostIssue;
