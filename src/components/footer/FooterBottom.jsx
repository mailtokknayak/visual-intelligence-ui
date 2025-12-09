import React from "react";
import "./css/footerBottom.css";

export default function FooterBottom() {
  return (
    <div className="footer-bottom">
      <p>© {new Date().getFullYear()} Visual Intelligence — All Rights Reserved</p>
    </div>
  );
}
