'use client';

import Link from 'next/link';

export default function AboutPage() {
  const focusAreas = [
    {
      title: "Reproducible AI Systems",
      desc: "Building transparent, benchmarked deep learning tools for multi-omics integration.",
      icon: "fas fa-code-branch"
    },
    {
      title: "Open Science Governance",
      desc: "Ensuring all tools, pipelines, and databases conform to FAIR (Findable, Accessible, Interoperable, Reusable) data principles.",
      icon: "fas fa-balance-scale"
    },
    {
      title: "Cross-Institutional Collaboration",
      desc: "Partnering with academic centers, non-profit institutions, and research hospitals to deploy genomics at scale.",
      icon: "fas fa-handshake"
    }
  ];

  return (
    <div className="page-wrapper">
      <section className="page-hero">
        <div className="container">
          <span className="badge-tag">Non-Profit Research Core</span>
          <h1 className="hero-title">About GenAI Research Labs</h1>
          <p className="hero-subtitle">
            An interdisciplinary research entity driving computational innovation and open-access genomics.
          </p>
        </div>
      </section>

      {/* ─── NARRATIVE SECTION ─── */}
      <section className="section-container">
        <div className="container">
          <div className="card editorial-card">
            <h2>Governance & Foundation Context</h2>
            <p className="lead-text">
              GenAI Research Labs operates as a specialized research entity supported by the 
              <strong> Sivasakthi Science Foundation (SSF)</strong>.
            </p>
            <p className="body-text">
              By unifying open-source software engineering, public database hosting, and university-level research mentorship, 
              we foster an ecosystem where computational innovations translate directly into educational and scientific outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* ─── CORE FOCUS AREAS ─── */}
      <section className="section-container bg-light">
        <div className="container">
          <div className="section-header text-center">
            <h2>Core Operational Focus Areas</h2>
            <p className="section-subtitle">Our commitments to scientific rigor and open access</p>
          </div>
          <div className="grid grid-cols-3 gap-md">
            {focusAreas.map((item, idx) => (
              <div key={idx} className="card text-center">
                <div className="icon-circle">
                  <i className={item.icon}></i>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}