"use client";
import React, { useEffect, useState } from "react";
import {
  Box, Button, FormControl, InputLabel, MenuItem, Select,
  TextField, Typography, Paper, Grid, Snackbar, Alert
} from "@mui/material";
import axios from "axios";

export default function InsertTableValues() {
  const [databases, setDatabases] = useState([]);
  const [tables, setTables] = useState([]);
  const [columns, setColumns] = useState([]);
  const [selectedDb, setSelectedDb] = useState("");
  const [selectedTable, setSelectedTable] = useState("");
  const [rowValues, setRowValues] = useState({});
  const [snackbar, setSnackbar] = useState({ open: false, severity: "info", message: "" });

  useEffect(() => {
    fetchDatabases();
  }, []);

  const fetchDatabases = async () => {
    try {
      const resp = await axios.get("http://127.0.0.1:8000/available-databases");
      setDatabases(resp.data.databases || []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchTables = async (db) => {
    try {
      const resp = await axios.get(`http://127.0.0.1:8000/show-tables/${db}`);
      setTables(resp.data.tables || []);
      setSelectedTable("");
      setColumns([]);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchColumns = async (db, table) => {
    try {
      const resp = await axios.get(`http://127.0.0.1:8000/table-columns/${db}/${table}`);
      setColumns(resp.data.columns || []);
      setRowValues({});
    } catch (err) {
      console.error(err);
    }
  };

  const handleInsert = async () => {
    const payload = {
      database: selectedDb,
      table_name: selectedTable,
      values: rowValues,
    };

    console.log("🚀 Sending payload:", payload);

    try {
      const resp = await axios.post("http://127.0.0.1:8000/insert-row", payload, {
        headers: { "Content-Type": "application/json" },
      });
      setSnackbar({ open: true, severity: "success", message: resp.data?.message || "Row inserted" });
    } catch (err) {
      console.error("Insert error:", err);
      const backendMsg =
        err?.response?.data?.detail ||
        JSON.stringify(err?.response?.data) ||
        err.message;
      setSnackbar({ open: true, severity: "error", message: `Insert failed: ${backendMsg}` });
    }
  };

  return (
    <Box display="flex" justifyContent="center" p={3}>
      <Paper elevation={6} sx={{ width: "100%", maxWidth: 800, p: 3, borderRadius: 3 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Insert Table Values
        </Typography>

        {/* Select Database */}
        <FormControl fullWidth margin="normal">
          <InputLabel>Select Database</InputLabel>
          <Select
            value={selectedDb}
            onChange={(e) => {
              setSelectedDb(e.target.value);
              fetchTables(e.target.value);
            }}
          >
            {databases.map((db) => (
              <MenuItem key={db} value={db}>{db}</MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Select Table */}
        {tables.length > 0 && (
          <FormControl fullWidth margin="normal">
            <InputLabel>Select Table</InputLabel>
            <Select
              value={selectedTable}
              onChange={(e) => {
                setSelectedTable(e.target.value);
                fetchColumns(selectedDb, e.target.value);
              }}
            >
              {tables.map((t) => (
                <MenuItem key={t} value={t}>{t}</MenuItem>
              ))}
            </Select>
          </FormControl>
        )}

        {/* Dynamic Form for Columns */}
        {columns.length > 0 && (
          <Box mt={3}>
            <Typography variant="h6">Enter Row Values</Typography>
            <Grid container spacing={2} mt={1}>
      {columns.map((col, idx) => (
  col.name === "id" ? null : (   // 👈 already hide करत होतास, तसंच ठेवा
    <Grid item xs={6} key={idx}>
      <TextField
        fullWidth
        label={`${col.name} (${col.type})`}
        value={rowValues[col.name] || ""}
        onChange={(e) => {
          let val = e.target.value;
          if (col.type.includes("int")) {
            const num = parseInt(val, 10);
            val = isNaN(num) ? null : num;
          }
          setRowValues({ ...rowValues, [col.name]: val });
        }}
      />
    </Grid>
  )
))}

            </Grid>
            <Box textAlign="center" mt={3}>
              <Button variant="contained" color="primary" onClick={handleInsert}>
                Insert Row
              </Button>
            </Box>
          </Box>
        )}

        <Snackbar
          open={snackbar.open}
          autoHideDuration={5000}
          onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
        >
          <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
        </Snackbar>
      </Paper>
    </Box>
  );
}
