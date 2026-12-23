import { Metadata } from 'next';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Services from '../components/Services';
import Portfolio from '../components/Portfolio';
import WhyUs from '../components/WhyUs';
import Process from '../components/Process';
import TechStack from '../components/TechStack';
import Testimonials from '../components/Testimonials';
import GeoBlock from '../components/GeoBlock';
import FAQ from '../components/FAQ';
import { defaultBuyerFaqs } from '../data/faqs';
import Contact from '../components/Contact';
import JsonLd from '../components/JsonLd';
import { siteConfig } from '../config/site';

export const metadata: Metadata = {
  title: 'Harvi IT Solutions | Enterprise Software, AI Solutions & Web Engineering',
  description: 'Enterprise IT solutions company engineering custom software, AI agents, high-performance Next.js web applications, and mobile apps with startup agility.',
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: 'Harvi IT Solutions | Enterprise Software, AI Solutions & Web Engineering',
    description: 'We build enterprise-grade software with startup speed. AI Solutions, Modern Web Architecture, Mobile Apps, and Modular ERP/CRM Nodes.',
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: 'en_US',
    type: 'website',
  },
};

const homeFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: defaultBuyerFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: typeof faq.answer === 'string' ? faq.answer : String(faq.answer),
    },
  })),
};

export default function Home() {
  return (
    <>
      <JsonLd data={homeFaqSchema} />
      {/* 1. Hero + Trust Marquee & Live Metrics */}
      <Hero />
      <Stats />

      {/* 2. Interactive Service Matrix */}
      <Services />

      {/* 3. Featured Case Studies Preview (Problem -> Architecture -> Result) */}
      <Portfolio />

      {/* 4. Why Harvi Comparison (Harvi vs. Agencies vs. Freelancers) */}
      <WhyUs />

      {/* 5. 5-Stage Engineering Workflow with Week-by-Week Timelines */}
      <Process />

      {/* 6. Categorized Interactive Tech Stack */}
      <TechStack />

      {/* 7. Social Proof, Verified Reviews & Industry Roles */}
      <Testimonials />

      {/* 8. AEO/GEO Machine Knowledge Block & Buyer FAQ */}
      <GeoBlock />
      <FAQ />

      {/* 9. Inline Consultation & Project Scoping Form */}
      <Contact />
    </>
  );
}
