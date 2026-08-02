'use client';

import Link from 'next/link';

export default function DatabasesPage() {
  const databases = [
    {
      name: "BMGA (Bharat Microbiome Genome Atlas)",
      tag: "Continental Metagenomics",
      desc: "A comprehensive, curated metagenomic database mapping the taxonomic and functional diversity of the Indian population's gut microbiome. BMGA catalogues novel metagenome-assembled genomes (MAGs), antimicrobial resistance (AMR) profiles, and metabolic pathway variations across diverse demographics.",
      stats: ["10,000+ MAGs", "AMR Profiles", "Metabolic Atlases"]
    },
    {
      name: "BGDB (Biodiversity Genomic Database)",
      tag: "Eukaryotic & Biodiversity",
      desc: "A public genomic database dedicated to cataloguing native plant, animal, and endemic eukaryotic species genomes. BGDB serves as a central hub for biodiversity conservation, evolutionary tracking, and comparative pangenomics across South Asia.",
      stats: ["Endemic Species", "Pangenome Views", "FASTA/GFF Access"]
    }
  ];

  return (
    <div className="page-wrapper">
      <section className="page-hero">
        <div className="container">
          <span className="badge-tag">FAIR Data Repositories</span>
          <h1 className="hero-title">Genomic Databases & Repositories</h1>
          <p className="hero-subtitle">
            Open-access genomic repositories mapping population metagenomics, gut microbiome dynamics, and regional biological diversity.
          </p>
        </div>
      </section>

      <section className="section-container">
        <div className="container">
          <div className="grid grid-cols-2 gap-md">
            {databases.map((db, idx) => (
              <div key={idx} className="card">
                <span className="db-tag">{db.tag}</span>
                <h2>{db.name}</h2>
                <p>{db.desc}</p>
                <div className="stat-pill-group">
                  {db.stats.map((stat, sIdx) => (
                    <span key={sIdx} className="stat-pill">{stat}</span>
                  ))}
                </div>
                <div className="card-footer-action">
                  <Link href="/contact?intent=database_access" className="btn-outline full-width">
                    Explore Repository <i className="fas fa-external-link-alt"></i>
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