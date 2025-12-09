import React from "react";
import { Container } from "@mui/material";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import AppRouter from "./AppRouter";
export default function App() {
  return (
    <div className="app-wrapper">
      <Header />
      <Container sx={{ mt: 4, flex: 1 }}>
        <AppRouter />
      </Container>
      <Footer />
    </div>
  );
}
