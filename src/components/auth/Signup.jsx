import React from "react";
import { Box, Button, TextField, Typography } from "@mui/material";

export default function Signup({ onClose }) {
  return (
    <Box sx={{ p: 4, width: 350 }}>
      <Typography variant="h6" mb={2}>Signup</Typography>

      <TextField fullWidth label="Name" margin="normal" />
      <TextField fullWidth label="Email" margin="normal" />
      <TextField fullWidth type="password" label="Password" margin="normal" />

      <Button fullWidth variant="contained" sx={{ mt: 2 }}>
        Create Account
      </Button>

      <Button fullWidth sx={{ mt: 1 }} onClick={onClose}>
        Close
      </Button>
    </Box>
  );
}
