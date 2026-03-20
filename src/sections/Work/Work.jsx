import React from "react";
import "./Work.css";

const works = [
  {
    title: 'Ambalaj X – Nord Brew Coffee',
    subtitle: 'Ambalaj modern și premium pentru retail & online',
    description:
      'Ambalaj creat pentru a ieși în evidență pe raft și în fotografii de produs. Rezultat: +18% vânzări în primele luni după lansare.',
    tag: 'Coffee / FMCG',
    image:
      'https://images.pexels.com/photos/1666073/pexels-photo-1666073.jpeg?auto=compress&cs=tinysrgb&w=1200',
    result: '+18% vânzări',
    services: ['Packaging design', 'Art direction'],
    year: '2024',
  },
  {
    title: 'Brand Y – Verde Skincare',
    subtitle: 'Identitate vizuală completă & sistem de packaging',
    description:
      'De la logo și paletă de culori până la ambalaje și materiale promoționale. Focus pe eleganță, claritate și memorabilitate.',
    tag: 'Beauty / Wellness',
    image:
      'https://images.pexels.com/photos/3735619/pexels-photo-3735619.jpeg?auto=compress&cs=tinysrgb&w=1200',
    result: 'Poziționare premium',
    services: ['Branding complet', 'Packaging'],
    year: '2023',
  },
  {
    title: 'Concept Z – Harbor Craft Beer',
    subtitle: 'Concept de etichetă pentru o linie exclusivistă',
    description:
      'Design creativ pentru o serie limitată de produse, cu impact vizual puternic și poziționare premium.',
    tag: 'Beverage',
    image:
      'https://images.pexels.com/photos/1552630/pexels-photo-1552630.jpeg?auto=compress&cs=tinysrgb&w=1200',
    result: 'Serie limitată sold out',
    services: ['Concept design', 'Label system'],
    year: '2022',
  },
];

const WorkSection = () => {
  return (
    <section className="work-section">
      <div className="work-container">
        <div className="work-header">
          <div>
            <span className="work-overline">PORTOFOLIU</span>
            <h2 className="work-title">Lucrări recente de branding & packaging.</h2>
            <p className="work-subtitle">
              Proiecte gândite pentru impact real – de la raftul fizic la prezența în online – cu rezultate măsurabile în vânzări și percepție de brand.
            </p>
          </div>
          <div className="work-tags">
            <span className="chip gold">Packaging</span>
            <span className="chip blue">Branding</span>
            <span className="chip white">Premium positioning</span>
          </div>
        </div>

        <div className="work-grid">
          {works.map((work, index) => (
            <div className="work-card" key={index}>
              <div className="work-card-image">
                <img src={work.image} alt={work.title} />
                <div className="work-overlay" />
                <div className="work-card-info">
                  <div className="work-card-number">{String(index + 1).padStart(2, '0')}</div>
                  <span className="work-card-tag">{work.tag}</span>
                  <span className="work-card-year">{work.year}</span>
                </div>
              </div>
              <div className="work-card-content">
                <h3>{work.title}</h3>
                <h4>{work.subtitle}</h4>
                <p>{work.description}</p>
                <div className="work-card-services">
                  {work.services.map((s, i) => (
                    <span key={i} className="chip service-chip">{s}</span>
                  ))}
                  <span className="chip result-chip">{work.result}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkSection;