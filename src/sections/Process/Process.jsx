import React from "react";
import "./Process.css";

const steps = [
  {
    label: "Brief & strategie",
    description:
      "Discutăm despre brand, public, obiective și contextul în care va trăi designul.",
  },
  {
    label: "Concept creativ",
    description:
      "Propun idei vizuale și direcții de design, aliniate cu strategia și poziționarea dorită.",
  },
  {
    label: "Dezvoltare & livrare",
    description:
      "Refinăm direcția aleasă și livrez fișiere finale, gata pentru producție sau implementare digitală.",
  },
  {
    label: "Implementare & suport",
    description:
      "Ofer ghidare pentru producție și folosirea corectă a designului în toate materialele.",
  },
];

const ProcessSection = () => {
  return (
    <section className="process-root">
      <div className="process-container">
        <div className="process-header">
          <span className="process-overline">PROCES</span>
          <h2 className="process-title">Cum lucrăm împreună</h2>
          <p className="process-subtitle">
            Un proces clar, în patru pași, astfel încât să știi mereu unde ne
            aflăm și ce urmează.
          </p>
        </div>

        <div className="process-grid">
          {steps.map((step, index) => (
            <div className="process-card" key={index}>
              <div className="process-step-number">{index + 1}</div>
              <h3 className="process-step-label">{step.label}</h3>
              <p className="process-step-desc">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;