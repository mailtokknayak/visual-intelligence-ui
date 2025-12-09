import React from "react";
import "./css/footer.css";

import FooterLogo from "./FooterLogo";
import FooterLinks from "./FooterLinks";
import FooterSocial from "./FooterSocial";
import FooterBottom from "./FooterBottom";

export default function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <FooterLogo />
        <FooterLinks />
        <FooterSocial />
      </div>

      <FooterBottom />
    </footer>
  );
}
