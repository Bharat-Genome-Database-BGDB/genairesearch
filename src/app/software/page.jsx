'use client';

import Link from 'next/link';
import "@styles/main.css";

export default function SoftwarePage() {
  const platforms = [
    {
      name: "MAYA (Multistage Analysis prokarYotic Annotations)",
      badge: "Flagship AI Suite",
      desc: "An end-to-end, LLM-enhanced pipeline for automated bacterial, viral, and fungal genome annotation. MAYA integrates structural gene prediction, functional domain assignment, and novel biosynthetic gene cluster (BGC) identification into a single reproducible computational workflow.",
      features: [
        "Automated gene identification and functional domain mapping",
        "LLM-guided biosynthetic gene cluster (BGC) discovery",
        "Reproducible Docker & Nextflow container execution"
      ]
    },
    {
      name: "VEDA (Versatile Engine for Data Annotation)",
      badge: "Eukaryotic Deep Learning",
      desc: "A deep learning framework tailored for complex eukaryotic assemblies. VEDA leverages sequence transformer models to resolve splice-site junctions, non-coding RNA elements, and structural variants across large, repeat-heavy eukaryotic genomes.",
      features: [
        "Sequence transformer models for splice-site prediction",
        "Repeat-masking and structural variant resolution",
        "High-throughput multi-species comparative genomic indexing"
      ]
    }
  ];

  return (
    <div className="page-wrapper">
      <section className="page-hero">
        <div className="container">
          <span className="badge-tag">Open Source Bio-Pipelines</span>
          <h1 className="hero-title">Software Platforms & Pipelines</h1>
          <p className="hero-subtitle">
            Open-access computational platforms engineered for reproducible, high-throughput multi-omics interpretation.
          </p>
        </div>
      </section>

      <section className="section-container">
        <div className="container">
          <div className="grid grid-cols-1 gap-lg">
            {platforms.map((item, idx) => (
              <div key={idx} className="card">
                <div className="card-header-flex">
                  <h2>{item.name}</h2>
                  <span className="badge-accent">{item.badge}</span>
                </div>
                <p className="platform-desc">{item.desc}</p>
                <div className="features-block">
                  <h4>Key Capabilities:</h4>
                  <ul>
                    {item.features.map((feat, fIdx) => (
                      <li key={fIdx}>
                        <i className="fas fa-check-circle text-cyan"></i> {feat}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="card-actions">
                  <Link href="/contact?intent=software_demo" className="btn-solid">
                    Request Pipeline Access
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}