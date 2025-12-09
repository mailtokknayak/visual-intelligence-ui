import React from "react";
import "./css/footerSocial.css";

import TwitterIcon from "@mui/icons-material/Twitter";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

export default function FooterSocial() {
  return (
    <div className="footer-social">
      <h3>Connect</h3>

      <div className="social-icons">
        <a href="#"><TwitterIcon /></a>
        <a href="#"><GitHubIcon /></a>
        <a href="#"><LinkedInIcon /></a>
      </div>
    </div>
  );
}
