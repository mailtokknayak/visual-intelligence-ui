import React from "react";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";

export default function MobileMenuButton() {
  return (
    <IconButton
      color="inherit"
      size="large"
      sx={{ display: { xs: "block", md: "none" } }}
    >
      <MenuIcon />
    </IconButton>
  );
}
