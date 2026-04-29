import React from "react";

export default function Hero() {
  const scrollToPlans = () => {
    document.getElementById("plans").scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero" id="home">
      <div>
        <h2>Transform Your Body</h2>
        <p>Train Hard. Stay Fit.</p>
        <button onClick={scrollToPlans}>Join Now</button>
      </div>
    </section>
  );
}