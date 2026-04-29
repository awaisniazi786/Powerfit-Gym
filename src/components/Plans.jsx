import React from "react";

const plans = [
  {
    name: "Basic",
    price: "$10/month",
    img: "https://images.unsplash.com/photo-1599058917765-a780eda07a3e",
  },
  {
    name: "Standard",
    price: "$25/month",
    img: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61",
  },
  {
    name: "Premium",
    price: "$50/month",
    img: "https://images.unsplash.com/photo-1517960413843-0aee8e2b3285",
  },
];

export default function Plans() {
  return (
    <section id="plans">
      <h2>Membership Plans</h2>

      <div className="cards">
        {plans.map((plan, i) => (
          <div className="plan" key={i}>
            <img src={plan.img} alt={plan.name} />
            <h3>{plan.name}</h3>
            <p>{plan.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}