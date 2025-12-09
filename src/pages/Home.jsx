import React from 'react';
import { Card, CardContent, Typography, Grid, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ToolsGrid from './ToolsGrid';
import ImageUpload from './ImageUpload';

export default function Home() {
  const navigate = useNavigate();

  const features = [
    { title: "Image Analysis", path: "/image-analysis" },
    { title: "Text Analysis", path: "/text-analysis" },
    { title: "Object Detection", path: "/object-detection" },
    { title: "Food Recognition", path: "/food-recognition" },
  ];

  return (
    <Box sx={{ maxWidth: 900, margin: "0 auto", mt: 4 }}>
       
      <Typography variant="h4" align="center" gutterBottom>
        Choose a Feature
      </Typography>
<ImageUpload />
      <Grid container spacing={3}>
        {features.map((item, idx) => (
          <Grid item xs={12} sm={6} md={3} key={idx}>
            <Card
              sx={{
                textAlign: "center",
                p: 2,
                cursor: "pointer",
                transition: "0.3s",
                "&:hover": { boxShadow: 6 }
              }}
              onClick={() => navigate(item.path)}
            >
              <CardContent>
                <Typography variant="h6">{item.title}</Typography>
                <Button
                  variant="outlined"
                  sx={{ mt: 2 }}
                  onClick={() => navigate(item.path)}
                >
                  Open
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      
    </Box>
  );
}
