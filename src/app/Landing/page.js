import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
} from "@mui/material";
import Link from "next/link"; // ✅ Use Next.js Link
import InventoryIcon from "@mui/icons-material/Inventory";        // SAP MM
import FactoryIcon from "@mui/icons-material/Factory";            // SAP PP
import LocalShippingIcon from "@mui/icons-material/LocalShipping"; // SAP SD
import AccountBalanceIcon from "@mui/icons-material/AccountBalance"; // SAP FI
import AssessmentIcon from "@mui/icons-material/Assessment";      // SAP CO
import PeopleIcon from "@mui/icons-material/People";              // SAP HCM
import VerifiedIcon from "@mui/icons-material/Verified";          // SAP QM
import BuildCircleIcon from "@mui/icons-material/BuildCircle";    // SAP PM
import WarehouseIcon from "@mui/icons-material/Warehouse";        // SAP WM
import WorkIcon from "@mui/icons-material/Work";        

export default function Landing() {
const cardData = [
  { title: "SAP MM (Material Management)", description: "Manage materials and procurement", icon: <InventoryIcon fontSize="large" />, link: "/sap-mm" },
  { title: "SAP PP (Production Planning)", description: "Production and manufacturing planning", icon: <FactoryIcon fontSize="large" />, link: "/sap-pp" },
  { title: "SAP SD (Sales & Distribution)", description: "Sales, shipping, and billing", icon: <LocalShippingIcon fontSize="large" />, link: "/sap-sd" },
  { title: "SAP FI (Financial Accounting)", description: "Financial reporting and accounting", icon: <AccountBalanceIcon fontSize="large" />, link: "/sap-fi" },
  { title: "SAP CO (Controlling)", description: "Cost management and reporting", icon: <AssessmentIcon fontSize="large" />, link: "/sap-co" },
  { title: "SAP HCM (Human Capital Management)", description: "HR and employee management", icon: <PeopleIcon fontSize="large" />, link: "/sap-hcm" },
  { title: "SAP QM (Quality Management)", description: "Product quality and compliance", icon: <VerifiedIcon fontSize="large" />, link: "/sap-qm" },
  { title: "SAP PM (Plant Maintenance)", description: "Asset and plant maintenance", icon: <BuildCircleIcon fontSize="large" />, link: "/sap-pm" },
  { title: "SAP WM (Warehouse Management)", description: "Warehouse and stock control", icon: <WarehouseIcon fontSize="large" />, link: "/sap-wm" },
  { title: "SAP PS (Project Systems)", description: "Project planning and execution", icon: <WorkIcon fontSize="large" />, link: "/sap-ps" },
  { title: "Create Database(This user inteface databse moudel)", description: "Project planning and execution", icon: <WorkIcon fontSize="large" />, link: "/database-connection" },
];

  const companyName = "SAP Technologies";

  return (
    <>
      {/* Hero Section */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: "400px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          mb: 4,
        }}
      >
        {/* Background Video */}
        <video
  autoPlay
  muted
  loop
  playsInline
  style={{
    width: "100%",
    height: "100%",
    objectFit: "cover",
    position: "absolute",
    top: 0,
    left: 0,
    zIndex: -1,
  }}
>
  <source src="/video/nextbgvideo.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>


        {/* Overlay */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0, 0, 0, 0.4)",
            zIndex: -1,
          }}
        />

        {/* Company Name (Animated) */}
        <Box
          sx={{
            position: "absolute",
            top: 20,
            left: 20,
            display: "flex",
            gap: "4px",
            zIndex: 2,
          }}
        >
          {companyName.split("").map((letter, index) => (
            <Typography
              key={index}
              variant="h5"
              sx={{
                color: "white",
                fontWeight: "bold",
                display: "inline-block",
                animation: "rotateLetter 1s linear",
                animationDelay: `${index * 0.3}s`,
                animationFillMode: "forwards",
                opacity: 0,
              }}
            >
              {letter}
            </Typography>
          ))}
        </Box>
      </Box>

      {/* Cards Section */}
      <Box sx={{ px: 4, pb: 6, mt: -38, position: "relative", zIndex: 2 }}>
        <Grid container spacing={3} justifyContent="center">
          {cardData.map((card, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Link href={card.link} style={{ textDecoration: "none" }}>
                <Card
                  sx={{
                    height: 200,
                    borderRadius: 3,
                    width: "200px",
                    boxShadow: 4,
                    transition: "0.3s",
                    "&:hover": { transform: "translateY(-8px)", boxShadow: 8 },
                  }}
                >
                  <CardContent
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      height: "100%",
                      textAlign: "center",
                      color: "#00214E",
                    }}
                  >
                    {card.icon}
                    <Typography variant="h6" gutterBottom sx={{ mt: 1 }}>
                      {card.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {card.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Link>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* CSS Keyframes */}
      <style>
        {`
          @keyframes rotateLetter {
            0% {
              transform: rotateY(0deg);
              opacity: 0;
            }
            50% {
              opacity: 1;
            }
            100% {
              transform: rotateY(360deg);
              opacity: 1;
            }
          }
        `}
      </style>
    </>
  );
}
