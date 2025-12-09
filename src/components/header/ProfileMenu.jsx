import React from "react";
import { IconButton, Menu, MenuItem, Avatar, Button, Box } from "@mui/material";

export default function ProfileMenu() {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleOpen = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
      {/* Profile Icon — for logged-in scenario */}
      <IconButton onClick={handleOpen} color="inherit">
        <Avatar sx={{ bgcolor: "#d28819ff", width: 32, height: 32 }}>U</Avatar>
      </IconButton>

      {/* Dropdown Menu */}
      <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
        <MenuItem onClick={handleClose}>My Profile</MenuItem>
        <MenuItem onClick={handleClose}>Settings</MenuItem>
        <MenuItem onClick={handleClose}>Logout</MenuItem>
      </Menu>
    </Box>
  );
}
