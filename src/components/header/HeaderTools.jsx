import React, { useState } from "react";
import Button from "@mui/material/Button";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ToolsMenu from "./ToolsMenu"; 

export default function HeaderTools() {
  const [anchorEl, setAnchorEl] = useState(null);

  const openMenu = (e) => setAnchorEl(e.currentTarget);
  const closeMenu = () => setAnchorEl(null);
  
  return (
    <>
 

 <Button
        color="inherit"
        endIcon={<ExpandMoreIcon />}
        onClick={openMenu}
      >
        Tools
      </Button>
      <ToolsMenu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={closeMenu}
      />
    </>
  );
}
