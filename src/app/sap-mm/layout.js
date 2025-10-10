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
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import InventoryIcon from "@mui/icons-material/Inventory";
import PeopleIcon from "@mui/icons-material/People";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
// import InventoryIcon from "@mui/icons-material/Inventory";
// import PeopleIcon from "@mui/icons-material/People";
import AssignmentIcon from "@mui/icons-material/Assignment";
// import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import ReceiptIcon from "@mui/icons-material/Receipt";
import WarehouseIcon from "@mui/icons-material/Warehouse";
import AssessmentIcon from "@mui/icons-material/Assessment";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import BusinessIcon from "@mui/icons-material/Business";
import CategoryIcon from "@mui/icons-material/Category";
import DashboardIcon from "@mui/icons-material/Dashboard";

export default function SAPMMLayout({ children }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(true);

const menuItems = [
  { label: "Dashboard", icon: <DashboardIcon />, link: "/sap-mm" },

  // Master Data
  { label: "Material Master", icon: <InventoryIcon />, link: "/sap-mm/material-master" },
  { label: "Vendor Management", icon: <PeopleIcon />, link: "/sap-mm/vendor-management" },
  { label: "Purchase Info Records", icon: <CategoryIcon />, link: "/sap-mm/purchase-info-records" },

  // Procurement
  { label: "Purchase Requisition", icon: <AssignmentIcon />, link: "/sap-mm/purchase-requisition" },
  { label: "Purchase Order", icon: <ShoppingCartIcon />, link: "/sap-mm/purchase-order" },
  { label: "Source Determination", icon: <BusinessIcon />, link: "/sap-mm/source-determination" },

  // Inventory & Logistics
  { label: "Goods Receipt", icon: <ReceiptLongIcon />, link: "/sap-mm/goods-receipt" },
  { label: "Invoice Verification", icon: <ReceiptIcon />, link: "/sap-mm/invoice-verification" },
  { label: "Inventory Management", icon: <WarehouseIcon />, link: "/sap-mm/inventory-management" },
  { label: "Logistics Execution", icon: <LocalShippingIcon />, link: "/sap-mm/logistics-execution" },

  // Analytics
  { label: "Reporting", icon: <AssessmentIcon />, link: "/sap-mm/reporting" },
];


//    const mmMenu = [
//     { key: "material_master", label: "Material Master", Icon: InventoryIcon, link: "/sap-mm/material-master" },
//     { key: "vendor_mgmt", label: "Vendor Management", Icon: PeopleIcon, link: "/sap-mm/vendor-management" },
//     { key: "purchase_req", label: "Purchase Requisition", Icon: AssignmentIcon, link: "/sap-mm/purchase-requisition" },
//     { key: "purchase_order", label: "Purchase Order", Icon: ShoppingCartIcon, link: "/sap-mm/purchase-order" },
//     { key: "goods_receipt", label: "Goods Receipt", Icon: ReceiptLongIcon, link: "/sap-mm/goods-receipt" },
//     { key: "invoice_verification", label: "Invoice Verification", Icon: ReceiptIcon, link: "/sap-mm/invoice-verification" },
//     { key: "inventory_mgmt", label: "Inventory Management", Icon: WarehouseIcon, link: "/sap-mm/inventory-management" },
//     { key: "reporting", label: "Reporting", Icon: AssessmentIcon, link: "/sap-mm/reporting" },
//   ];

  return (
    <Box sx={{ display: "flex", height: "100vh" }}>
      {/* Sidebar */}
      <Box
        sx={{
          width: open ? 220 : 70,
          bgcolor: "white",
          borderRight: "1px solid #eee",
          transition: "width 0.2s",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: open ? "space-between" : "center",
            px: 2,
            py: 1,
            borderBottom: "1px solid #eee",
          }}
        >
          {open && <Typography variant="h6">SAP MM</Typography>}
          <IconButton onClick={() => setOpen(!open)} size="small">
            <MenuIcon />
          </IconButton>
        </Box>

        {/* Menu */}
        <List sx={{ flexGrow: 1 }}>
          {menuItems.map((item) => (
            <Link
              key={item.link}
              href={item.link}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <ListItemButton selected={pathname === item.link}>
                <ListItemIcon>{item.icon}</ListItemIcon>
                {open && <ListItemText primary={item.label} />}
              </ListItemButton>
            </Link>
          ))}
        </List>
      </Box>

      {/* Main Content */}
      <Box sx={{ flexGrow: 1, bgcolor: "#f9fafc", p: 3, overflowY: "auto" }}>
        {children}
      </Box>
    </Box>
  );
}
