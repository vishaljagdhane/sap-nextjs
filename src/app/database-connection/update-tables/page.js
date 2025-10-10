"use client";
import React, { useEffect, useState } from "react";
import {
  Box, Button, FormControl, InputLabel, MenuItem, Select,
  TextField, Typography, Paper, Snackbar, Alert, Dialog,
  DialogTitle, DialogContent, DialogActions, Table,
  TableHead, TableRow, TableCell, TableBody
} from "@mui/material";
import axios from "axios";

export default function UpdateTable() {
  const [databases, setDatabases] = useState([]);
  const [tables, setTables] = useState([]);
  const [columns, setColumns] = useState([]);
  const [rows, setRows] = useState([]);

  const [selectedDb, setSelectedDb] = useState("");
  const [selectedTable, setSelectedTable] = useState("");

  const [editRowIndex, setEditRowIndex] = useState(null);
  const [editRowValues, setEditRowValues] = useState({});
  const [openDialog, setOpenDialog] = useState(false);

  const [snackbar, setSnackbar] = useState({ open: false, severity: "info", message: "" });

  useEffect(() => {
    fetchDatabases();
  }, []);

  const fetchDatabases = async () => {
    const resp = await axios.get("http://127.0.0.1:8000/available-databases");
    setDatabases(resp.data.databases || []);
  };

  const fetchTables = async (db) => {
    const resp = await axios.get(`http://127.0.0.1:8000/show-tables/${db}`);
    setTables(resp.data.tables || []);
    setSelectedTable("");
    setColumns([]);
    setRows([]);
  };

  const fetchTableData = async (db, table) => {
    try {
      // 1️⃣ Columns
      const colResp = await axios.get(`http://127.0.0.1:8000/table-columns/${db}/${table}`);
      setColumns(colResp.data.columns || []);

      // 2️⃣ Rows (need backend API /get-rows/{db}/{table})
      const rowResp = await axios.get(`http://127.0.0.1:8000/get-rows/${db}/${table}`);
      setRows(rowResp.data.rows || []);

      setOpenDialog(true);
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditRow = (row, index) => {
    setEditRowIndex(index);
    setEditRowValues(row);
  };

  const handleUpdate = async () => {
    const payload = {
      database: selectedDb,
      table_name: selectedTable,
      values: editRowValues,
    };

    try {
      const resp = await axios.put("http://127.0.0.1:8000/update-row", payload);
      setSnackbar({ open: true, severity: "success", message: resp.data?.message || "Row updated" });
      setEditRowIndex(null);
      setOpenDialog(false);
    } catch (err) {
      console.error("Update error:", err);
      setSnackbar({ open: true, severity: "error", message: "Update failed" });
    }
  };

  return (
    <Box display="flex" justifyContent="center" p={3}>
      <Paper elevation={6} sx={{ width: "100%", maxWidth: 1000, p: 3, borderRadius: 3 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Update Table Values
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

        {/* Dialog with Table */}
        <Dialog open={openDialog} onClose={() => setOpenDialog(false)} fullWidth maxWidth="lg">
          <DialogTitle>Update Rows in {selectedTable}</DialogTitle>
          <DialogContent>
            <Table>
              <TableHead>
                <TableRow>
                  {columns.map((col) => (
                    <TableCell key={col.name}>{col.name}</TableCell>
                  ))}
                  <TableCell>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((row, rowIndex) => (
                  <TableRow key={rowIndex}>
                    {columns.map((col) => (
                      <TableCell key={col.name}>
                        {editRowIndex === rowIndex ? (
                          <TextField
                            fullWidth
                            value={editRowValues[col.name] || ""}
                            onChange={(e) =>
                              setEditRowValues({ ...editRowValues, [col.name]: e.target.value })
                            }
                          />
                        ) : (
                          row[col.name]
                        )}
                      </TableCell>
                    ))}
                    <TableCell>
                      {editRowIndex === rowIndex ? (
                        <Button color="primary" onClick={handleUpdate}>Save</Button>
                      ) : (
                        <Button color="secondary" onClick={() => handleEditRow(row, rowIndex)}>Edit</Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDialog(false)}>Close</Button>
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
