"use client";
import React from "react";
import { Box, Grid, Card, CardContent, Typography } from "@mui/material";
import StorageIcon from "@mui/icons-material/Storage";
import TableChartIcon from "@mui/icons-material/TableChart";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import AssessmentIcon from "@mui/icons-material/Assessment";

export default function DatbaseHome() {
  // Dummy summary data
  const summary = [
    {
      title: "Databases",
      value: 3,
      description: "Active databases in system",
      icon: <StorageIcon fontSize="large" color="primary" />,
    },
    {
      title: "Tables",
      value: 15,
      description: "Total tables across databases",
      icon: <TableChartIcon fontSize="large" color="secondary" />,
    },
    {
      title: "Rows",
      value: 2450,
      description: "Total records stored",
      icon: <InsertDriveFileIcon fontSize="large" color="success" />,
    },
    {
      title: "Storage Size",
      value: "120 MB",
      description: "Approx database size",
      icon: <AssessmentIcon fontSize="large" color="error" />,
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Database Summary
      </Typography>

      <Grid container spacing={3}>
        {summary.map((item) => (
          <Grid item xs={12} sm={6} md={3} key={item.title}>
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: 3,
                transition: "0.3s",
                "&:hover": { transform: "translateY(-6px)", boxShadow: 6 },
              }}
            >
              <CardContent sx={{ textAlign: "center" }}>
                {item.icon}
                <Typography variant="h5" fontWeight="bold" mt={1}>
                  {item.value}
                </Typography>
                <Typography variant="subtitle1">{item.title}</Typography>
                <Typography variant="caption" color="text.secondary">
                  {item.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
