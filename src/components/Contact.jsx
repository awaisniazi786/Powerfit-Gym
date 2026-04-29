import React, { useState } from "react";

export default function Contact() {
  const [msg, setMsg] = useState("");

  const handleSend = () => {
    setMsg("Message sent successfully!");
  };

  return (
    <section id="contact">
      <h2>Contact Us</h2>

      <div className="contact-box">
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <textarea placeholder="Message"></textarea>

        <button onClick={handleSend}>Send</button>
        <p>{msg}</p>
      </div>
    </section>
  );
}