"use client";
import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stepper,
  Step,
  StepLabel,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import SaveIcon from "@mui/icons-material/Save";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import CloseIcon from "@mui/icons-material/Close";
import ApiServices from "@/app/api-services/ApiServices";

export default function CreateDatabasePage() {
  const [dbName, setDbName] = useState("");
  const [message, setMessage] = useState("");
  const [openDialog, setOpenDialog] = useState(false);
  const [activeStep, setActiveStep] = useState(-1);
  const [showStatus, setShowStatus] = useState(false);
  const { createDatabaseApi } = ApiServices();

  const steps = [
    "Submitted",
    "Checked",
    "Reviewed",
    "Manager Approved",
    "Final Approved",
  ];

  // Check validation
  const handleCheck = () => {
    if (dbName.trim() === "") {
      setMessage("⚠️ Please enter a database name");
    } else {
      setMessage(`✅ Database name "${dbName}" is available`);
    }
  };

  // Submit DB to backend
  // const handleSubmit = async () => {
  //   if (!dbName) {
  //     setMessage("⚠️ Database name is required");
  //     return;
  //   }
  //   try {
  //     const res = await fetch(`http://127.0.0.1:8000/create-database/${dbName}`, {
  //       method: "POST",
  //     });
  //     const data = await res.json();
  //     setMessage(data.message || "Database created successfully 🚀");
  //   } catch (error) {
  //     setMessage("❌ Error creating database");
  //   }
  // };
const handelSubmit = async () => {
  if (!dbName) {
    setMessage("⚠️ Database name is required");
    return;
  }

  try {
    const response = await fetch(
      `http://127.0.0.1:8000/create-database/${dbName}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      // Show FastAPI error message if available
      setMessage(`❌ Failed: ${data.error || response.statusText}`);
      console.error("Backend error:", data);
      return;
    }

    setMessage(data.message || "Database created successfully 🚀");
    console.log("Response from API:", data);
  } catch (error) {
    console.error("Error:", error);
    setMessage("❌ Could not connect to backend");
  }
};



  // Open dialog on Prev
  const handlePrev = () => {
    setOpenDialog(true);
  };

  // Fake status approval
  const handleStatus = () => {
    setShowStatus(true);
    if (activeStep < steps.length - 1) {
      setActiveStep(activeStep + 1);
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Paper elevation={3} sx={{ p: 4, maxWidth: 500, mx: "auto", borderRadius: 3 }}>
        <Typography variant="h5" fontWeight="bold" mb={2}>
          Create Database
        </Typography>

        <TextField
          fullWidth
          label="Database Name"
          value={dbName}
          onChange={(e) => setDbName(e.target.value)}
          variant="outlined"
          sx={{ mb: 2 }}
        />

        <Stack direction="row" spacing={2} justifyContent="space-between">
          <Button
            variant="outlined"
            color="secondary"
            startIcon={<ArrowBackIcon />}
            onClick={handlePrev}
          >
            Prev
          </Button>

          <Button
            variant="contained"
            color="info"
            startIcon={<CheckCircleIcon />}
            onClick={handleCheck}
          >
            Check
          </Button>

          <Button
            variant="contained"
            color="primary"
            startIcon={<SaveIcon />}
            onClick={handelSubmit}
          >
            Submit
          </Button>
        </Stack>

        <Button
          fullWidth
          variant="contained"
          color="success"
          startIcon={<AssignmentTurnedInIcon />}
          sx={{ mt: 2 }}
          onClick={handleStatus}
        >
          Show Status
        </Button>

        {message && (
          <Typography
            variant="body2"
            sx={{ mt: 2, color: message.startsWith("✅") ? "green" : "red" }}
          >
            {message}
          </Typography>
        )}
      </Paper>

      {/* Prev Button Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Database Info</DialogTitle>
        <DialogContent>
          <Typography>
            Database Name: <b>{dbName || "Not Entered"}</b>
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Approval Status with Close */}
      {showStatus && (
        <Paper sx={{ mt: 4, p: 3, maxWidth: 600, mx: "auto", borderRadius: 2 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="h6">Approval Status</Typography>
            <Button
              size="small"
              color="error"
              startIcon={<CloseIcon />}
              onClick={() => setShowStatus(false)}
            >
              Close Status
            </Button>
          </Stack>

          <Stepper activeStep={activeStep} alternativeLabel sx={{ mt: 2 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </Paper>
      )}
    </Box>
  );
}
