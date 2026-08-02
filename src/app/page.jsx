'use client';

import Link from 'next/link';

export default function HomePage() {
  const pillars = [
    {
      title: "Generative AI & Annotation Pipelines",
      desc: "Engineering next-generation computational frameworks (MAYA & VEDA) for automated microbial and eukaryotic genome annotation.",
      icon: "fas fa-brain",
      link: "/software"
    },
    {
      title: "Open Access Databases & Pangenomics",
      desc: "Architecting public-facing genomic repositories (BMGA & BGDB) to map biological diversity and host-microbiome interactions.",
      icon: "fas fa-database",
      link: "/databases"
    },
    {
      title: "Advanced Academic Training & Workshops",
      desc: "Empowering Ph.D. scholars, postdocs, and university faculties through intensive workshops in generative AI, computational genomics, and scientific communication.",
      icon: "fas fa-graduation-cap",
      link: "/academics"
    },
    {
      title: "Translational Research & Publications",
      desc: "Translating multi-omics findings into peer-reviewed journals, open-source software packages, and reproducible bio-pipelines.",
      icon: "fas fa-microscope",
      link: "/about"
    }
  ];

  return (
    <div className="home-container">
      {/* ─── HERO SECTION ─── */}
      <section className="hero-section">
        <div className="container">
          <span className="badge-tag">GenAI Research Labs • Computational Core</span>
          <h1 className="hero-title">
            Democratizing Eukaryotic & Microbiome Genomics Through Generative Intelligence
          </h1>
          <p className="hero-subtitle">
            GenAI Research Labs bridges multi-omics, evolutionary biology, and artificial intelligence. 
            From automated genome annotation pipelines to continental-scale microbiome atlases, we build 
            open-access computational engines to decode life across all domains.
          </p>
          <div className="hero-cta-group">
            <Link href="/software" className="btn-solid">
              Explore Software & Pipelines <i className="fas fa-arrow-right"></i>
            </Link>
            <Link href="/databases" className="btn-outline">
              Access Genomic Databases
            </Link>
          </div>
        </div>
      </section>

      {/* ─── CORE MISSION NARRATIVE ─── */}
      <section className="section-container bg-light">
        <div className="container">
          <div className="narrative-card card">
            <h2 className="section-title">Core Mission</h2>
            <p className="lead-text">
              At GenAI Research Labs, we believe the bottleneck in modern genomics is no longer data generation—it is interpretation. 
              We engineer specialized, generative AI frameworks and scalable computational pipelines to solve fundamental challenges 
              in genome assembly, functional annotation, and comparative genomics.
            </p>
            <p className="body-text">
              Operating at the intersection of non-profit research governance (via the <strong>Sivasakthi Science Foundation</strong>) 
              and academic excellence, our labs pioneer end-to-end multi-omics architectures. Whether resolving hypervariable 
              eukaryotic loci or constructing native biodiversity databases, our goal remains singular: turning high-dimensional sequence data 
              into actionable biological intelligence.
            </p>
          </div>
        </div>
      </section>

      {/* ─── 4-CARD PILLARS GRID ─── */}
      <section className="section-container">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Key Pillars at a Glance</h2>
            <p className="section-subtitle">Our core operational and scientific research verticals</p>
          </div>
          
          <div className="grid grid-cols-2 gap-md">
            {pillars.map((pillar, idx) => (
              <div key={idx} className="card pillar-card">
                <div className="icon-wrapper">
                  <i className={pillar.icon}></i>
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.desc}</p>
                <Link href={pillar.link} className="link-arrow">
                  Learn More <i className="fas fa-chevron-right"></i>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}