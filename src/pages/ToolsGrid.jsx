import React from "react";
import { Grid, Card, CardActionArea, CardContent, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { tools } from "../data/tools";

export default function ToolsGrid() {
  const navigate = useNavigate();

  return (
    <Grid container spacing={3}>
      {tools.map((tool) => (
        <Grid item key={tool.id} xs={12} sm={6} md={4} lg={3}>
          <Card
            sx={{
              borderRadius: 3,
              boxShadow: 3,
              transition: "0.3s",
              "&:hover": { transform: "translateY(-5px)", boxShadow: 6 }
            }}
          >
            <CardActionArea onClick={() => navigate(`/tool/${tool.id}`)}>
              <CardContent sx={{ textAlign: "center", py: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  {tool.label}
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
