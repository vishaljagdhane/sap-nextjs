"use client";
import { Box, Typography, Grid, Paper } from "@mui/material";
import InventoryIcon from "@mui/icons-material/Inventory";
import PeopleIcon from "@mui/icons-material/People";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AssignmentIcon from "@mui/icons-material/Assignment";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import WarehouseIcon from "@mui/icons-material/Warehouse";
import AssessmentIcon from "@mui/icons-material/Assessment";

export default function SAPMMHome() {
  const modules = [
    { title: "Material Master", icon: <InventoryIcon fontSize="large" color="primary" /> },
    { title: "Vendor Management", icon: <PeopleIcon fontSize="large" color="secondary" /> },
    { title: "Purchase Requisition", icon: <AssignmentIcon fontSize="large" color="success" /> },
    { title: "Purchase Order", icon: <ShoppingCartIcon fontSize="large" color="warning" /> },
    { title: "Goods Receipt", icon: <ReceiptLongIcon fontSize="large" color="info" /> },
    { title: "Inventory Management", icon: <WarehouseIcon fontSize="large" color="error" /> },
    { title: "Reporting", icon: <AssessmentIcon fontSize="large" color="primary" /> },
    { title: "Reporting", icon: <AssessmentIcon fontSize="large" color="primary" /> },
    { title: "Reporting", icon: <AssessmentIcon fontSize="large" color="primary" /> },
  ];

  return (
    <Box sx={{ p: 3 }}>
      {/* Welcome Section */}
      <Box
        sx={{
          bgcolor: "primary.main",
          color: "white",
          borderRadius: 2,
          p: 3,
          mb: 4,
          boxShadow: 3,
        }}
      >
        <Typography variant="h4" fontWeight="bold">
          Welcome to SAP MM Dashboard
        </Typography>
        <Typography variant="body1" sx={{ mt: 1 }}>
          Manage your materials, vendors, procurement, inventory, and reporting in one place.
        </Typography>
      </Box>

      {/* Modules Grid */}
      <Grid container spacing={3}>
        {modules.map((mod, idx) => (
          <Grid item xs={12} sm={6} md={4} key={idx}>
            <Paper
              elevation={3}
              sx={{
                p: 3,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 3,
                transition: "all 0.2s",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: 6,
                  cursor: "pointer",
                },
              }}
            >
              {mod.icon}
              <Typography variant="h6" sx={{ mt: 2, fontWeight: "bold" }}>
                {mod.title}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
