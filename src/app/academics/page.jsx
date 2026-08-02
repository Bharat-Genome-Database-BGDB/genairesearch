'use client';

import Link from 'next/link';

export default function AcademicsPage() {
  const courses = [
    {
      title: "Hands-on Generative AI & Deep Learning Workshops",
      target: "Ph.D. Scholars & Early-Career Researchers",
      desc: "Intensive, project-based bootcamps covering large language models (LLMs) in biology, sequence transformers, and neural network architectures for biological sequence design."
    },
    {
      title: "Dissertation & Thesis Mentorship",
      target: "Postgraduate & Ph.D. Candidates",
      desc: "Direct research guidance, computational infrastructure access, and co-advisorship for university students executing master's theses or doctoral dissertations in bioinformatics and computational genomics."
    },
    {
      title: "Scientific Communication & Open Science",
      target: "Doctoral Scholars & University Faculty",
      desc: "A foundational course focusing on grant drafting, high-impact manuscript preparation, open science practices, and transparent research reporting."
    }
  ];

  return (
    <div className="page-wrapper">
      <section className="page-hero">
        <div className="container">
          <span className="badge-tag">Academic Excellence</span>
          <h1 className="hero-title">Academic Programs & Research Mentorship</h1>
          <p className="hero-subtitle">
            Bridging the gap between computational innovation and academic curriculum through workshops, research guidance, and degree development.
          </p>
        </div>
      </section>

      {/* ─── COURSES LIST ─── */}
      <section className="section-container">
        <div className="container">
          <div className="section-header">
            <h2>Academic Workshops & Mentorship Tracks</h2>
          </div>
          <div className="grid grid-cols-3 gap-md">
            {courses.map((course, idx) => (
              <div key={idx} className="card course-card">
                <span className="badge-light">{course.target}</span>
                <h3>{course.title}</h3>
                <p>{course.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── UNIVERSITY PARTNERSHIP FEATURE ─── */}
      <section className="section-container bg-light">
        <div className="container">
          <div className="card feature-highlight-card">
            <div className="feature-icon">
              <i className="fas fa-university"></i>
            </div>
            <div className="feature-content">
              <span className="badge-accent">Curriculum Development for NICHE</span>
              <h2>Master's Program in Microbiome Studies</h2>
              <p>
                Developed in partnership with the <strong>Noorul Islam Centre for Higher Education (NICHE)</strong>, 
                this pioneer curriculum offers a multidisciplinary postgraduate degree bridging metagenomics, computational biology, 
                clinical microbiome applications, and biostatistics. It prepares students for research leadership in precision medicine, 
                agriculture, and environmental biotechnology.
              </p>
              <Link href="/contact?intent=academic_intake" className="btn-solid">
                Inquire About Academic Collaboration
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}