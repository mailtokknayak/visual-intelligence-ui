import React, { useState } from "react";
import {
  Box,
  Button,
  Typography,
  Card,
  CardMedia,
  CardContent,
  CircularProgress,
  Grid,
  Link,
  Paper
} from "@mui/material";
import UploadIcon from "@mui/icons-material/Upload";
import ImageSearchIcon from "@mui/icons-material/ImageSearch";

export default function ImageUpload() {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };


  return (
    <Box sx={{ maxWidth: 900, mx: "auto", mt: 6, p: 2 }}>
      <Box textAlign="center" mb={5}>
        <Typography variant="h3" fontWeight={700} gutterBottom>
          Image to Text Converter
        </Typography>

        <Typography
          variant="h6"
          sx={{ maxWidth: 650, mx: "auto", color: "text.secondary" }}
        >
          Convert any picture into selectable text in seconds.  
          Upload an image and let our AI extract text with precision.
        </Typography>
      </Box>

      {/* ------------------------------ */}
      {/*           Upload Card          */}
      {/* ------------------------------ */}
      <Paper
        elevation={4}
        sx={{
          p: 4,
          textAlign: "center",
          borderRadius: 4,
          background: "linear-gradient(to right, #ffffff, #fafafa)",
        }}
      >
        {!image && (
          <>
            <ImageSearchIcon sx={{ fontSize: 90, opacity: 0.3 }} />
            <Typography variant="h6" mt={2} fontWeight={600}>
              Drag & Drop image here
            </Typography>

            <Typography variant="body2" sx={{ mt: 1, color: "text.secondary" }}>
              JPG • PNG • JPEG • GIF • PDF
            </Typography>

            <Button
              variant="contained"
              component="label"
              startIcon={<UploadIcon />}
              sx={{ mt: 3, px: 4, py: 1.4, borderRadius: 20 }}
            >
              Upload Image
              <input hidden accept="image/*" type="file" onChange={handleFileChange} />
            </Button>
          </>
        )}

        {image && (
          <>
            <CardMedia
              component="img"
              src={image}
              alt="Uploaded"
              sx={{
                maxHeight: 380,
                objectFit: "contain",
                borderRadius: 3,
                boxShadow: 2,
              }}
            />

            {loading && (
              <Box mt={3}>
                <CircularProgress />
                <Typography mt={2} fontWeight={500}>
                  Extracting text...
                </Typography>
              </Box>
            )}
          </>
        )}
      </Paper>

      {/* ------------------------------ */}
      {/*         Results Section         */}
      {/* ------------------------------ */}
      {!loading && results.length > 0 && (
        <Box mt={6}>
          <Typography
            variant="h4"
            fontWeight={700}
            textAlign="center"
            mb={4}
          >
            Detected Accessories
          </Typography>

          <Grid container spacing={3}>
            {results.map((item, idx) => (
              <Grid item xs={12} md={6} key={idx}>
                <Card
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    boxShadow: 4,
                    background: "#ffffff",
                  }}
                >
                  <CardContent>
                    <Typography variant="h6" fontWeight={700}>
                      {item.name}
                    </Typography>

                    {item.preferred && (
                      <Typography
                        sx={{
                          color: "success.main",
                          fontWeight: 600,
                          mt: 0.5,
                        }}
                      >
                        ★ Preferred Platform
                      </Typography>
                    )}

                    <Box mt={2}>
                      <Typography variant="subtitle2" fontWeight={600}>
                        Buy from:
                      </Typography>

                      <Box sx={{ display: "flex", gap: 3, mt: 1 }}>
                        <Link href={item.links.amazon} underline="hover">
                          Amazon
                        </Link>
                        <Link href={item.links.flipkart} underline="hover">
                          Flipkart
                        </Link>
                        <Link href={item.links.myntra} underline="hover">
                          Myntra
                        </Link>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </Box>
  );
}
