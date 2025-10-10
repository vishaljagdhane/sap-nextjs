"use client";
import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  Grid,
  Paper,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Snackbar,
  Alert,
  CircularProgress,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import axios from "axios";

export default function CreateTable() {
  const [database, setDatabase] = useState("");
  const [menuDatabase, setMenuDatabase] = useState([]);
  const [tableName, setTableName] = useState("");
  const [columns, setColumns] = useState([
    {
      name: "",
      type: "",
      length: "",
      primaryKey: "No",
      foreignKey: "No",
      referencesTable: "",
      referencesColumn: "",
      notNull: "No",
      unique: "No",
      autoIncrement: "No",
      codePrefix: "",
      defaultValue: "",
    },
  ]);

  const [openDialog, setOpenDialog] = useState(false);
  const [creating, setCreating] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    severity: "info",
    message: "",
  });
  const [lastSql, setLastSql] = useState(null);

  useEffect(() => {
    fetchAvailableDatabases();
  }, []);

  const fetchAvailableDatabases = async () => {
    try {
      const resp = await axios.get("http://127.0.0.1:8000/available-databases");
      setMenuDatabase(resp.data.databases || []);
    } catch (err) {
      console.error("Error fetching DBs:", err);
    }
  };

  const postgresDataTypes = [
    "INT",
    "BIGINT",
    "SMALLINT",
    "SERIAL",
    "BIGSERIAL",
    "NUMERIC",
    "DECIMAL",
    "VARCHAR",
    "CHAR",
    "TEXT",
    "BOOLEAN",
    "DATE",
    "TIMESTAMP",
    "UUID",
    "JSON",
  ];

  const yesNoOptions = ["Yes", "No"];

  const sanitizeIdentifier = (s) => {
    if (!s) return s;
    return s.trim().replace(/\s+/g, "_").toLowerCase();
  };

  const buildPayload = () => {
    return {
      database: database,
      table_name: sanitizeIdentifier(tableName),
      columns: columns.map((col) => {
        const cn = sanitizeIdentifier(col.name);
        const dt = col.length ? `${col.type}(${col.length})` : col.type;
        return {
          column_name: cn,
          data_type: dt,
          is_primary_key: col.primaryKey === "Yes",
          is_foreign_key: col.foreignKey === "Yes",
          references_table: col.referencesTable || null,
          references_column: col.referencesColumn || null,
          not_null: col.notNull === "Yes",
          unique: col.unique === "Yes",
          auto_increment: col.autoIncrement === "Yes",
          code_prefix: col.codePrefix || null,
          default_value:
            col.defaultValue !== undefined && col.defaultValue !== ""
              ? col.defaultValue
              : null,
        };
      }),
    };
  };

  const validateBeforePreview = () => {
    if (!tableName || tableName.trim() === "") {
      return { ok: false, message: "Please enter Table Name" };
    }
    for (let i = 0; i < columns.length; i++) {
      const c = columns[i];
      if (!c.name || c.name.trim() === "")
        return { ok: false, message: `Column ${i + 1}: name required` };
      if (!c.type || c.type.trim() === "")
        return { ok: false, message: `Column ${i + 1}: data type required` };
      if (["VARCHAR", "CHAR", "NUMERIC", "DECIMAL"].includes(c.type)) {
        if (!c.length || c.length.trim() === "")
          return {
            ok: false,
            message: `Column ${i + 1}: length/precision required for ${c.type}`,
          };
      }
    }
    return { ok: true };
  };

  const handleAddColumn = () => {
    setColumns((prev) => [
      ...prev,
      {
        name: "",
        type: "",
        length: "",
        primaryKey: "No",
        foreignKey: "No",
        referencesTable: "",
        referencesColumn: "",
        notNull: "No",
        unique: "No",
        autoIncrement: "No",
        codePrefix: "",
        defaultValue: "",
      },
    ]);
  };

  const handleChangeColumn = (index, field, value) => {
    setColumns((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  };

  const handleRemoveColumn = (index) => {
    setColumns((prev) => prev.filter((_, i) => i !== index));
  };

  const handleOpenPreview = () => {
    const v = validateBeforePreview();
    if (!v.ok) {
      setSnackbar({ open: true, severity: "warning", message: v.message });
      return;
    }
    setOpenDialog(true);
  };

  const handleConfirmCreate = async () => {
    const payload = buildPayload();
    console.log("Creating with payload:", payload);
    setCreating(true);
    setLastSql(null);

    try {
      const resp = await axios.post(
        "http://127.0.0.1:8000/create-table",
        payload,
        {
          headers: { "Content-Type": "application/json" },
        }
      );
      setCreating(false);
      setOpenDialog(false);
      setSnackbar({
        open: true,
        severity: "success",
        message: resp.data?.message || "Table created",
      });
      if (resp.data?.sql) setLastSql(resp.data.sql);
    } catch (err) {
      setCreating(false);
      console.error("Create error:", err);
      const backendMsg =
        err?.response?.data?.detail ||
        err?.response?.data?.message ||
        JSON.stringify(err?.response?.data) ||
        err.message;
      setSnackbar({
        open: true,
        severity: "error",
        message: `Create failed: ${backendMsg}`,
      });
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="flex-start"
      minHeight="100vh"
      bgcolor="#f5f5f5"
      p={3}
    >
      <Paper elevation={6} sx={{ maxWidth: 1100, width: "100%", p: 3, borderRadius: 3 }}>
        <Typography variant="h4" gutterBottom align="center" fontWeight="bold">
          Create Database Table
        </Typography>

        <form onSubmit={(e) => e.preventDefault()}>
          <FormControl fullWidth margin="normal">
            <InputLabel>Select Database</InputLabel>
            <Select
              value={database}
              onChange={(e) => setDatabase(e.target.value)}
            >
              {menuDatabase.map((db) => (
                <MenuItem key={db} value={db}>
                  {db}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="Table Name"
            variant="outlined"
            margin="normal"
            value={tableName}
            onChange={(e) => setTableName(e.target.value)}
            required
          />

          <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>
            Columns
          </Typography>

          {columns.map((col, index) => (
            <Card key={index} variant="outlined" sx={{ mb: 2, borderRadius: 2 }}>
              <CardContent>
                <Grid container spacing={2} alignItems="center">
                  <Grid item xs={2}>
                    <TextField
                      fullWidth
                      label="Column Name"
                      value={col.name}
                      onChange={(e) =>
                        handleChangeColumn(index, "name", e.target.value)
                      }
                      required
                    />
                  </Grid>

                  <Grid item xs={2}>
                    <FormControl fullWidth>
                      <InputLabel>Data Type</InputLabel>
                      <Select
                        value={col.type}
                        onChange={(e) =>
                          handleChangeColumn(index, "type", e.target.value)
                        }
                        required
                      >
                        {postgresDataTypes.map((type) => (
                          <MenuItem key={type} value={type}>
                            {type}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid item xs={1.5}>
                    {["VARCHAR", "CHAR", "NUMERIC", "DECIMAL"].includes(
                      col.type
                    ) && (
                      <TextField
                        fullWidth
                        label="Length"
                        value={col.length}
                        onChange={(e) =>
                          handleChangeColumn(index, "length", e.target.value)
                        }
                        placeholder="e.g. 100 or 10,2"
                      />
                    )}
                  </Grid>

                  {["primaryKey", "foreignKey", "notNull", "unique"].map(
                    (field, i) => (
                      <Grid item xs={1.5} key={i}>
                        <FormControl fullWidth>
                          <InputLabel>
                            {field === "primaryKey"
                              ? "PK"
                              : field === "foreignKey"
                              ? "FK"
                              : field === "notNull"
                              ? "Not Null"
                              : "Unique"}
                          </InputLabel>
                          <Select
                            value={col[field]}
                            onChange={(e) =>
                              handleChangeColumn(index, field, e.target.value)
                            }
                          >
                            {yesNoOptions.map((opt) => (
                              <MenuItem key={opt} value={opt}>
                                {opt}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </Grid>
                    )
                  )}

                  <Grid item xs={1.5}>
                    <FormControl fullWidth>
                      <InputLabel>AutoInc</InputLabel>
                      <Select
                        value={col.autoIncrement}
                        onChange={(e) =>
                          handleChangeColumn(index, "autoIncrement", e.target.value)
                        }
                      >
                        {yesNoOptions.map((opt) => (
                          <MenuItem key={opt} value={opt}>
                            {opt}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  {col.autoIncrement === "Yes" && (
                    <Grid item xs={2}>
                      <TextField
                        fullWidth
                        label="Code Prefix"
                        value={col.codePrefix}
                        onChange={(e) =>
                          handleChangeColumn(index, "codePrefix", e.target.value)
                        }
                        placeholder="e.g. RAW / PKG"
                      />
                    </Grid>
                  )}

                  <Grid item xs={2}>
                    <TextField
                      fullWidth
                      label="Default"
                      value={col.defaultValue}
                      onChange={(e) =>
                        handleChangeColumn(index, "defaultValue", e.target.value)
                      }
                      placeholder="Optional"
                    />
                  </Grid>

                  <Grid item xs={1} textAlign="center">
                    <IconButton
                      color="error"
                      onClick={() => handleRemoveColumn(index)}
                      disabled={columns.length === 1}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          ))}

          <Button
            variant="outlined"
            color="primary"
            onClick={handleAddColumn}
            sx={{ mt: 1 }}
          >
            + Add Column
          </Button>

          <Box
            mt={4}
            textAlign="center"
            display="flex"
            gap={2}
            justifyContent="center"
          >
            <Button
              variant="outlined"
              color="info"
              size="large"
              onClick={handleOpenPreview}
            >
              Check
            </Button>

            <Button
              onClick={handleConfirmCreate}
              variant="contained"
              color="success"
              size="large"
            >
              Create Table
            </Button>
          </Box>
        </form>

        {/* Preview Dialog */}
        <Dialog
          open={openDialog}
          onClose={() => setOpenDialog(false)}
          maxWidth="lg"
          fullWidth
        >
          <DialogTitle>Preview Table Structure</DialogTitle>
          <DialogContent>
            <Typography variant="subtitle1" gutterBottom>
              Database: <b>{database}</b> | Table:{" "}
              <b>{sanitizeIdentifier(tableName)}</b>
            </Typography>

            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Column Name</TableCell>
                  <TableCell>Data Type</TableCell>
                  <TableCell>Length</TableCell>
                  <TableCell>PK</TableCell>
                  <TableCell>FK</TableCell>
                  <TableCell>Not Null</TableCell>
                  <TableCell>Unique</TableCell>
                  <TableCell>AutoInc</TableCell>
                  <TableCell>Prefix</TableCell>
                  <TableCell>Default</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {columns.map((col, idx) => (
                  <TableRow key={idx}>
                    <TableCell>{sanitizeIdentifier(col.name)}</TableCell>
                    <TableCell>{col.type}</TableCell>
                    <TableCell>{col.length}</TableCell>
                    <TableCell>{col.primaryKey}</TableCell>
                    <TableCell>{col.foreignKey}</TableCell>
                    <TableCell>{col.notNull}</TableCell>
                    <TableCell>{col.unique}</TableCell>
                    <TableCell>{col.autoIncrement}</TableCell>
                    <TableCell>{col.codePrefix}</TableCell>
                    <TableCell>{col.defaultValue}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {lastSql && (
              <>
                <Typography variant="subtitle2" sx={{ mt: 2 }}>
                  Last executed SQL:
                </Typography>
                <Paper
                  sx={{
                    p: 2,
                    mt: 1,
                    whiteSpace: "pre-wrap",
                    fontFamily: "monospace",
                  }}
                >
                  {lastSql}
                </Paper>
              </>
            )}
          </DialogContent>

          <DialogActions>
            <Button onClick={() => setOpenDialog(false)} color="inherit">
              Cancel
            </Button>

            <Button
              onClick={handleConfirmCreate}
              variant="contained"
              color="primary"
              disabled={creating}
              startIcon={creating ? <CircularProgress size={18} /> : null}
            >
              {creating ? "Creating..." : "Confirm & Create"}
            </Button>
          </DialogActions>
        </Dialog>

        <Snackbar
          open={snackbar.open}
          autoHideDuration={8000}
          onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
        >
          <Alert
            severity={snackbar.severity}
            onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Paper>
    </Box>
  );
}
