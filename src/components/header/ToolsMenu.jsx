import React from "react";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useNavigate } from "react-router-dom";
import { tools } from "../../data/tools";

export default function ToolsMenu({ anchorEl, open, onClose }) {
  const navigate = useNavigate();

  const handleSelect = (toolId) => {
    onClose();
    navigate(`/tool/${toolId}`);
  };

  return (
    <Menu anchorEl={anchorEl} open={open} onClose={onClose}>
      {tools.map((tool) => (
        <MenuItem key={tool.id} onClick={() => handleSelect(tool.id)}>
          {tool.label}
        </MenuItem>
      ))}
    </Menu>
  );
}
