import React from "react";
import "./css/footerLinks.css";

export default function FooterLinks() {
  return (
    <div className="footer-links">
      <h3>Quick Links</h3>
      <ul>
        <li><a href="#">Upload</a></li>
        <li><a href="#">Image Analysis</a></li>
        <li><a href="#">Video Analysis</a></li>
        <li><a href="#">Accessory Detection</a></li>
        <li><a href="#">Pricing</a></li>
        <li><a href="#">Docs</a></li>
      </ul>
    </div>
  );
}
