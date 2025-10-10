"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Divider,
  Tooltip,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import StorageIcon from "@mui/icons-material/Storage";          // Database
import TableChartIcon from "@mui/icons-material/TableChart";    // Tables
import AddBoxIcon from "@mui/icons-material/AddBox";            // Insert
import EditIcon from "@mui/icons-material/Edit";                // Update
import DeleteIcon from "@mui/icons-material/Delete";            // Delete
import AssessmentIcon from "@mui/icons-material/Assessment";    // Reporting

export default function ConnectuonDatabaseLayout({ children }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(true);

  const menuItems = [
    { label: "Dashboard", icon: <DashboardIcon />, link: "/database-connection" },
    { label: "Create Database", icon: <StorageIcon />, link: "/database-connection/create-database" },
    { label: "Create Table", icon: <TableChartIcon />, link: "/database-connection/create-table" },
    { label: "Insert Data", icon: <AddBoxIcon />, link: "/database-connection/insert-table-values" },
    { label: "Update Data", icon: <EditIcon />, link: "/database-connection/update-tables" },
    { label: "Delete Data", icon: <DeleteIcon />, link: "/database-connection/delete" },
    { label: "Show Tables", icon: <TableChartIcon />, link: "/database-connection/show-tables" },
    { label: "Reporting", icon: <AssessmentIcon />, link: "/database-connection/reporting" },
  ];

  return (
    <Box sx={{ display: "flex", height: "100vh", bgcolor: "#f4f6f8" }}>
      {/* Sidebar */}
      <Box
        sx={{
          width: open ? 220 : 72,
          bgcolor: "#fff",
          borderRight: "1px solid #e0e0e0",
          transition: "width 0.2s",
          display: "flex",
          flexDirection: "column",
          boxShadow: 2,
        }}
      >
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: open ? "space-between" : "center",
            px: 2,
            py: 1.5,
            borderBottom: "1px solid #eee",
          }}
        >
          {open && (
            <Typography variant="h6" fontWeight="bold" color="primary">
              DB Manager
            </Typography>
          )}
          <IconButton onClick={() => setOpen(!open)} size="small" color="primary">
            <MenuIcon />
          </IconButton>
        </Box>

        {/* Menu */}
        <List sx={{ flexGrow: 1, mt: 1 }}>
          {menuItems.map((item) => (
            <Tooltip key={item.link} title={!open ? item.label : ""} placement="right">
              <Link href={item.link} style={{ textDecoration: "none", color: "inherit" }}>
                <ListItemButton
                  selected={pathname === item.link}
                  sx={{
                    borderRadius: 1,
                    mx: 1,
                    mb: 0.5,
                    "&.Mui-selected": {
                      bgcolor: "primary.main",
                      color: "white",
                      "& .MuiListItemIcon-root": { color: "white" },
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 0, mr: open ? 2 : "auto", color: "primary.main" }}>
                    {item.icon}
                  </ListItemIcon>
                  {open && <ListItemText primary={item.label} />}
                </ListItemButton>
              </Link>
            </Tooltip>
          ))}
        </List>

        <Divider />

        {/* Footer */}
        <Box sx={{ p: 1, textAlign: "center" }}>
          <Typography variant="caption" color="text.secondary">
            © 2025 SAP DB
          </Typography>
        </Box>
      </Box>

      {/* Main Content */}
      <Box
        sx={{
          flexGrow: 1,
          p: 3,
          overflowY: "auto",
          bgcolor: "#f9fafc",
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
