"use client";
import React, { useEffect, useState } from "react";
import {
  Box, Button, FormControl, InputLabel, MenuItem, Select,
  Typography, Paper, Dialog, DialogTitle, DialogContent,
  DialogActions, Table, TableHead, TableRow, TableCell, TableBody
} from "@mui/material";
import axios from "axios";

export default function DeleteTable() {
  const [databases, setDatabases] = useState([]);
  const [tables, setTables] = useState([]);
  const [columns, setColumns] = useState([]);
  const [rows, setRows] = useState([]);
  const [selectedDb, setSelectedDb] = useState("");
  const [selectedTable, setSelectedTable] = useState("");
  const [openDialog, setOpenDialog] = useState(false);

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
    const colResp = await axios.get(`http://127.0.0.1:8000/table-columns/${db}/${table}`);
    setColumns(colResp.data.columns || []);

    const rowResp = await axios.get(`http://127.0.0.1:8000/get-rows/${db}/${table}`);
    let rows = rowResp.data.rows || [];

    // Filter out already deleted rows from localStorage
    const deletedKey = `${db}_${table}_deleted`;
    const deletedRows = JSON.parse(localStorage.getItem(deletedKey) || "[]");
    rows = rows.filter(r => !deletedRows.find(d => d.id === r.id));

    setRows(rows);
    setOpenDialog(true);
  };

  const handleDelete = (row) => {
    const deletedKey = `${selectedDb}_${selectedTable}_deleted`;
    const deletedRows = JSON.parse(localStorage.getItem(deletedKey) || "[]");

    // Save deleted row in localStorage
    localStorage.setItem(deletedKey, JSON.stringify([...deletedRows, row]));

    // Remove from UI
    setRows(rows.filter(r => r.id !== row.id));
  };

  return (
    <Box display="flex" justifyContent="center" p={3}>
      <Paper elevation={6} sx={{ width: "100%", maxWidth: 1000, p: 3, borderRadius: 3 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Delete Table Rows (UI Only)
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

        {/* Dialog with Rows */}
        <Dialog open={openDialog} onClose={() => setOpenDialog(false)} fullWidth maxWidth="lg">
          <DialogTitle>Rows in {selectedTable}</DialogTitle>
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
                {rows.map((row, idx) => (
                  <TableRow key={idx}>
                    {columns.map((col) => (
                      <TableCell key={col.name}>{row[col.name]}</TableCell>
                    ))}
                    <TableCell>
                      <Button color="error" onClick={() => handleDelete(row)}>Delete</Button>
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
      </Paper>
    </Box>
  );
}
