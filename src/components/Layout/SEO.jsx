'use client';
import React from 'react';
import Head from 'next/head';

/**
 * @component SEO
 * @description Standardized SEO component for GenAI Research Labs.
 * Locks in brand metadata and social preview cards across all routes.
 * @param {string} title - Page-specific title
 * @param {string} description - Meta description
 * @param {string} keywords - Array of keyword strings
 * @param {string} image - Path to the social sharing image
 */
const SEO = ({ title, description, keywords, image }) => {
  // --- PROJECT-SPECIFIC BRANDING (GenAI Research Labs Configuration) ---
  const brandName = 'GenAI Research Labs™';
  const titleSuffix = ' | GenAI Research Labs™';
  const siteUrl = 'https://genairesearch.org';
  const defaultImage = '/images/global/Seo_genai.png';
  
  // --- LOGIC ---
  const pageTitle = title 
    ? `${title}${titleSuffix}` 
    : brandName;

  const pageDescription = description || 'Advancing biological discoveries at the intersection of Artificial Intelligence, Deep Learning, and Genomics.';
  const pageKeywords = keywords?.join(', ') || 'GenAI Research Labs, Artificial Intelligence, Genomics, Sequence Transformers, Structural Biology, Machine Learning, Deep Learning';
  const pageImage = image || `${siteUrl}${defaultImage}`;

  return (
    <Head>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="keywords" content={pageKeywords} />

      {/* Open Graph / Facebook */}
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={pageImage} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={siteUrl} />

      {/* Twitter */}
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={pageImage} />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
};

export default SEO;