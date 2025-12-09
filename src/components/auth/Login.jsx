import React from "react";
import { Box, TextField, Button, Typography } from "@mui/material";

export default function Login({ onClose, switchToSignup }) {
  return (
    <Box>
      <Typography variant="h6" mb={2}>Login</Typography>

      <TextField fullWidth label="Email" margin="normal" />
      <TextField fullWidth label="Password" type="password" margin="normal" />

      <Button fullWidth variant="contained" sx={{ mt: 2 }}>
        Login
      </Button>

      <Button fullWidth sx={{ mt: 1 }} onClick={switchToSignup}>
        Create an Account
      </Button>

      <Button fullWidth sx={{ mt: 1 }} onClick={onClose}>
        Close
      </Button>
    </Box>
  );
}
