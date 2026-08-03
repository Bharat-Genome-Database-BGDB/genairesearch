'use client';

import Link from 'next/link';
import Layout from '@layout/Layout';
import "@styles/main.css";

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
    <Layout 
      title="Genomic Databases & Repositories | GenAI Research Labs" 
      description="Open-access genomic repositories mapping population metagenomics, gut microbiome dynamics, and regional biological diversity."
    >
      <main className="container py-xl">
        {/* ─── HERO SECTION ─── */}
        <header className="hero mb-lg">
          <span className="badge mb-md">FAIR Data Repositories</span>
          <h1 className="hero-title">Genomic Databases & Repositories</h1>
          <p className="hero-tagline">
            Open-access genomic repositories mapping population metagenomics, gut microbiome dynamics, and regional biological diversity.
          </p>
        </header>

        {/* ─── DATABASES GRID ─── */}
        <section className="section-stack">
          <div className="grid-2">
            {databases.map((db, idx) => (
              <div key={idx} className="card p-xl flex flex-column justify-content-between">
                <div>
                  <span className="badge mb-md">{db.tag}</span>
                  <h2 className="card-title" style={{ fontSize: '1.75rem' }}>{db.name}</h2>
                  <p className="card-body mb-lg" style={{ marginTop: '12px' }}>{db.desc}</p>
                  
                  <div className="flex flex-wrap gap-md mb-lg">
                    {db.stats.map((stat, sIdx) => (
                      <span 
                        key={sIdx} 
                        style={{
                          backgroundColor: 'var(--brand-surface-subtle)',
                          borderRadius: '20px',
                          color: 'var(--brand-primary)',
                          fontSize: '0.85rem',
                          fontWeight: 600,
                          padding: '6px 14px'
                        }}
                      >
                        {stat}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ marginTop: '24px' }}>
                  <Link href="/contact?intent=database_access" className="btn-outline" style={{ width: '100%' }}>
                    Explore Repository <i className="fas fa-external-link-alt"></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </Layout>
  );
}