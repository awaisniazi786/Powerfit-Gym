import React from "react";

const services = [
  {
    title: "Personal Training",
    img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b",
  },
  {
    title: "Cardio Training",
    img: "https://images.unsplash.com/photo-1554284126-aa88f22d8b74",
  },
  {
    title: "Weight Lifting",
    img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48",
  },
  {
    title: "Yoga",
    img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
  },
];

export default function Services() {
  return (
    <section id="services">
      <h2>Our Services</h2>

      <div className="cards">
        {services.map((item, index) => (
          <div className="card" key={index}>
            <img src={item.img} alt={item.title} />
            <h3>{item.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}