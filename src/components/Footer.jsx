import React from "react";

export default function Footer() {
  return (
    <footer>
      <div className="footer-container">
        <div>
          <h2>PowerFit</h2>
          <p>Transform your body with the best gym experience.</p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <a href="#home">Home</a><br />
          <a href="#services">Services</a><br />
          <a href="#plans">Plans</a>
        </div>

        <div>
          <h3>Contact</h3>
          <p>Email: awaissniazi786@gmail.com</p>
          <p>Phone: +923297685778</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 PowerFit Gym</p>
      </div>
    </footer>
  );
}