import React from "react";
import "./css/footerLogo.css";

import ImageIcon from "@mui/icons-material/Image";

export default function FooterLogo() {
  return (
    <div className="footer-logo">
      <ImageIcon fontSize="large" />
      <h2>Visual Intelligence</h2>
      <p className="footer-tagline">Smart Image & Video Understanding</p>
    </div>
  );
}
