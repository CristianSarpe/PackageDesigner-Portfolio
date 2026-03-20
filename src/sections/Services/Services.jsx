import React from "react";
import "./Services.css";

const services = [
  {
    number: "01",
    title: "Packaging Design Premium",
    description:
      "Ambalaje create strategic pentru a atrage atenția și a crește valoarea percepută a produsului.",
    items: [
      "Concept vizual & direcție creativă",
      "Design etichetă / sistem ambalare",
      "Pregătire fișiere pentru tipar",
      "Mockup-uri realiste",
    ],
  },
  {
    number: "02",
    title: "Identitate Vizuală & Logo",
    description:
      "Identități vizuale construite pentru poziționare premium și diferențiere clară.",
    items: [
      "Strategie vizuală",
      "Logo principal + versiuni",
      "Paletă cromatică premium",
      "Sistem tipografic coerent",
    ],
  },
  {
    number: "03",
    title: "Branding Complet",
    description:
      "Soluție integrată pentru branduri care vor consistență și impact.",
    items: [
      "Strategie de brand",
      "Identitate completă",
      "Packaging",
      "Materiale marketing",
    ],
  },
  {
    number: "04",
    title: "Brand Guidelines",
    description:
      "Manual de brand pentru utilizare corectă și consecventă.",
    items: [
      "Reguli utilizare logo",
      "Reguli culoare",
      "Tipografie",
      "Exemple aplicate",
    ],
  },
  {
    number: "05",
    title: "Consultanță Strategică",
    description:
      "Direcție și claritate pentru poziționare premium și optimizare vizuală.",
    items: [
      "Audit vizual",
      "Recomandări strategice",
      "Poziționare brand",
      "Optimizare percepție premium",
    ],
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="services-section">
      <div className="services-container">
        <p className="services-heading">SERVICII</p>
        <h2 className="services-subheading">Ce pot crea pentru brandul tău</h2>
        <p className="services-intro">
          De la ambalaje premium la identități vizuale complete, fiecare serviciu este gândit să
          poziționeze brandul tău clar, coerent și memorabil.
        </p>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <span className="service-number">{service.number}</span>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul>
                {service.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="services-cta">
          <p>
            Vrei un design care să poziționeze brandul tău la nivel premium?
          </p>
          <button>Hai să discutăm proiectul</button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;