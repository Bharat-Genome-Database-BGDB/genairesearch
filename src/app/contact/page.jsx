'use client'; 

import { useState } from "react";
import { supabase } from "@db/supabaseClient";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.id]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const { error } = await supabase
        .from('contact_submissions')
        .insert([
          {
            org_slug: 'genairesearch',
            name: formData.name,
            email: formData.email,
            subject: formData.subject,
            message: formData.message,
            form_intent: 'contact_page',
            status: 'pending'
          }
        ]);

      if (error) throw error;

      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      console.error('Error submitting form:', err);
      setStatus('error');
      setErrorMessage(err.message || 'Failed to submit inquiry. Please try again.');
    }
  };

  return (
    <div className="page-wrapper">
      {/* ─── PAGE HERO ─── */}
      <section className="page-hero">
        <div className="container">
          <span className="badge-tag">Get in Touch</span>
          <h1 className="hero-title">Contact & Collaborations</h1>
          <p className="hero-subtitle">
            Connect with GenAI Research Labs for deep learning computational project proposals, multi-omics dataset access, and research fellowships.
          </p>
        </div>
      </section>

      {/* ─── MAIN CONTACT SECTION ─── */}
      <section className="section-container">
        <div className="container">
          <div className="grid grid-cols-3 gap-lg">
            
            {/* Left Column: Context Channels (1 col) */}
            <aside className="contact-info-sidebar">
              <div className="card info-card">
                <h3><i className="fas fa-atom text-cyan"></i> Research Lab Headquarters</h3>
                <p>
                  GenAI Research Labs<br />
                  7, Belhaven Gardens, Kawdiar,<br />
                  Thiruvananthapuram, Kerala, India
                </p>
                <p className="contact-detail-line">
                  <strong>Email:</strong> labs@genairesearch.org
                </p>
              </div>

              <div className="card info-card">
                <h3><i className="fas fa-dna text-cyan"></i> Multi-Omics & Joint Processing</h3>
                <p>
                  We welcome joint biological processing requests, open-source model configuration evaluations, and deep learning computational project proposals from clinical research groups and institutional partners.
                </p>
              </div>

              <div className="card info-card">
                <h3><i className="fas fa-graduation-cap text-cyan"></i> Internships & Fellowships</h3>
                <p>Academic researchers, bioinformatics graduates, and AI engineers can interface with our pipelines via:</p>
                <ul className="sidebar-list">
                  <li>Computational genomics bootcamps</li>
                  <li>Postdoctoral research positions</li>
                  <li>Open-source dataset contributions</li>
                </ul>
              </div>
            </aside>

            {/* Right Column: Interaction Form Block (2 cols) */}
            <section className="card contact-form-card grid-span-2">
              {status === 'success' ? (
                <div className="form-success-box text-center">
                  <i className="fas fa-check-circle text-cyan success-icon"></i>
                  <h2>Inquiry Submitted Successfully</h2>
                  <p>Thank you for reaching out to GenAI Research Labs. Our research team will review your proposal and get back to you shortly.</p>
                  <button 
                    onClick={() => setStatus('idle')} 
                    className="btn-solid"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  {status === 'error' && (
                    <div className="form-error-banner">
                      <i className="fas fa-exclamation-triangle"></i> {errorMessage}
                    </div>
                  )}

                  <div className="form-group">
                    <label htmlFor="name">Full Name / Lead Investigator</label>
                    <input 
                      type="text" 
                      id="name" 
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Dr. / Prof. / Your name" 
                      required 
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Institutional Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@university.edu" 
                      required 
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject">Inquiry Classification</label>
                    <input 
                      type="text" 
                      id="subject" 
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Research Proposal, Dataset Access, or Fellowship" 
                      required 
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Collaboration or Technical Details</label>
                    <textarea 
                      id="message" 
                      rows={5} 
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Describe your computational needs, model requirements, or research parameters..." 
                      required
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    className="btn-solid full-width"
                    disabled={status === 'submitting'}
                  >
                    {status === 'submitting' ? (
                      <>Submitting Pipeline Inquiry...</>
                    ) : (
                      <>Submit Pipeline Inquiry <i className="fas fa-paper-plane"></i></>
                    )}
                  </button>
                </form>
              )}
            </section>

          </div>
        </div>
      </section>
    </div>
  );
}