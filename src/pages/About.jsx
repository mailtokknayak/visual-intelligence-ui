import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';

export default function About() {
return (
<Card>
<CardContent>
<Typography variant="h5">About</Typography>
<Typography variant="body2">This project demonstrates a minimal setup of React + Redux Toolkit + React Router + Material UI.</Typography>
</CardContent>
</Card>
);
}