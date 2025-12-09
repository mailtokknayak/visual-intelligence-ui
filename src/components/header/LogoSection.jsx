import React from "react";
import "./css/logoSection.css";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import ImageIcon from "@mui/icons-material/Image";
import { useNavigate } from "react-router-dom";

export default function LogoSection() {
  const navigate = useNavigate();

  return (
    <Box 
      className="logo-section"
      onClick={() => navigate("/home")}
      sx={{ cursor: "pointer" }}
    >
      <ImageIcon fontSize="medium" />
      <Typography variant="h6" className="logo-title">
        Visual Intelligence
      </Typography>
    </Box>
  );
}
