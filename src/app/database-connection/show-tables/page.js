"use client";
import React, { useEffect, useState } from "react";
import {
  Box, FormControl, InputLabel, MenuItem, Select,
  Typography, Paper, Snackbar, Alert, Dialog,
  DialogTitle, DialogContent, DialogActions,
  Table, TableHead, TableRow, TableCell, TableBody, Button, IconButton
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import axios from "axios";

export default function ShowTables() {
  const [databases, setDatabases] = useState([]);
  const [tables, setTables] = useState([]);
  const [columns, setColumns] = useState([]);
  const [rows, setRows] = useState([]);
  const [selectedDb, setSelectedDb] = useState("");
  const [selectedTable, setSelectedTable] = useState("");
  const [openDialog, setOpenDialog] = useState(false);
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
      setRows([]);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchTableData = async (db, table) => {
    try {
      const colResp = await axios.get(`http://127.0.0.1:8000/table-columns/${db}/${table}`);
      setColumns(colResp.data.columns || []);

      const rowResp = await axios.get(`http://127.0.0.1:8000/get-rows/${db}/${table}`);
      setRows(rowResp.data.rows || []);

      setOpenDialog(true);
    } catch (err) {
      console.error("Fetch table data error:", err);
      setSnackbar({ open: true, severity: "error", message: "Failed to fetch table data" });
    }
  };

  return (
    <Box display="flex" justifyContent="center" p={3}>
      <Paper elevation={6} sx={{ width: "100%", maxWidth: 1000, p: 3, borderRadius: 3 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Show Tables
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
                fetchTableData(selectedDb, e.target.value);
              }}
            >
              {tables.map((t) => (
                <MenuItem key={t} value={t}>{t}</MenuItem>
              ))}
            </Select>
          </FormControl>
        )}

        {/* Dialog to Show Table Data */}
        <Dialog
          open={openDialog}
          onClose={() => setOpenDialog(false)}
          fullWidth
          maxWidth="lg"
          PaperProps={{
            sx: { border: "2px solid #1976d2", borderRadius: 3 }
          }}
        >
          <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            Table: {selectedTable}
            <IconButton onClick={() => setOpenDialog(false)} color="error">
              <CloseIcon />
            </IconButton>
          </DialogTitle>

          <DialogContent sx={{ maxHeight: "500px", overflowY: "auto" }}>
            <Table>
              <TableHead>
                <TableRow>
                  {columns.map((col) => (
                    <TableCell key={col.name}>{col.name}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((row, idx) => (
                  <TableRow key={idx}>
                    {columns.map((col) => (
                      <TableCell key={col.name}>{row[col.name]}</TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </DialogContent>

          <DialogActions>
            <Button onClick={() => setOpenDialog(false)} variant="outlined" color="primary">
              Close
            </Button>
          </DialogActions>
        </Dialog>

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
