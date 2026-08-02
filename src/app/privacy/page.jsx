'use client';

import "@styles/main.css";

export default function PrivacyPage() {
  return (
    <main className="container">
      
      <header className="hero-identity-group">
        <h1 className="hero-main-title">Data Privacy & Computational Terms</h1>
        <p className="hero-sub-tagline">
          Please read our model governance standards and institutional multi-omics data protocols before interfacing with our research engines.
        </p>
      </header>

      <article>
        <div className="privacy-meta-date">
          Last Updated: May 2026
        </div>

        <section className="card">
          <h2>1. Terms of Computational Usage</h2>
          <p className="body-text">
            By accessing our web endpoints, model documentation, and API prototypes, you agree to comply with and be bound by the following research parameters. The content provided on this platform spans deep learning architectures, computational multi-omics benchmarks, and algorithmic research outputs for peer validation and collaborative exploration.
          </p>
          <p className="body-text">
            Unauthorized exploitation of our infrastructure, including automated scraping of active server endpoints, launching model denial-of-service (DoS) payloads, or modifying our core Next.js/Python frameworks outside of their designated license wrappers, is strictly prohibited.
          </p>
        </section>

        <section className="card">
          <h2>2. Multi-Omics Data Protection & Model Safety</h2>
          <p className="body-text">
            GenAI Research Labs prioritizes stringency when processing raw or intermediate biological data:
          </p>
          <ul className="sidebar-list">
            <li><strong>Non-Retention of Query Inputs:</strong> We do not log or persistently store unencrypted FASTA, FASTQ, structural PDB files, or user sequence queries submitted to public demonstration endpoints.</li>
            <li><strong>Isolated Ephemeral Memory:</strong> Sequences parsed through model demos run inside isolated, volatile memory buffers and are cleared immediately post-inference.</li>
            <li><strong>Zero Third-Party Training:</strong> Submitted research payloads are never harvested to fine-tune third-party commercial LLMs or external AI foundation models.</li>
          </ul>
          <p className="body-text">
            We maintain absolute isolation boundaries between separate research groups. We do not rent, trade, or distribute pipeline metadata, intellectual summaries, or contact databases to outside corporate entities.
          </p>
        </section>

        <section className="card">
          <h2>3. Intellectual Property, Model Weights & Open Science</h2>
          <p className="body-text">
            Our production platforms, custom sequence visualization engines, and underlying pipeline orchestration systems are protected properties of GenAI Research Labs.
          </p>
          <p className="body-text">
            However, in adherence to our open-science ethos, public research weights, pre-trained transformer checkpoints, and benchmarking utilities are actively open-sourced under permissive academic frameworks (e.g., Apache 2.0 or MIT licenses) hosted on our official version-controlled repositories. Users reproducing or fine-tuning our open-access architectures must credit GenAI Research Labs and append the required documentation headers in compliance with those respective terms.
          </p>
        </section>

      </article>
    </main>
  );
}