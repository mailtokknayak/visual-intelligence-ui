import React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import UploadIcon from "@mui/icons-material/Upload";
import Brightness4Icon from "@mui/icons-material/Brightness4";

import SearchBar from "./SearchBar";
import FeaturesMenu from "./FeaturesMenu";

export default function DesktopNav() {
  return (
    <Box
      sx={{
        display: { xs: "none", md: "flex" },
        gap: 3,
        alignItems: "center",
      }}
    >
      <Button color="inherit">Upload</Button>

      <FeaturesMenu />

      <Button color="inherit">Docs</Button>
      <Button color="inherit">Pricing</Button>

      <SearchBar />

      <IconButton color="inherit">
        <Brightness4Icon />
      </IconButton>

      <Button
        variant="contained"
        startIcon={<UploadIcon />}
        sx={{ borderRadius: 3, px: 3 }}
      >
        Upload
      </Button>
    </Box>
  );
}
