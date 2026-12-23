import { Metadata } from 'next';
import Portfolio from '../../components/Portfolio';
import Testimonials from '../../components/Testimonials';
import Contact from '../../components/Contact';
import JsonLd from '../../components/JsonLd';
import { siteConfig } from '../../config/site';
import { Award } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Engineering Portfolio & Production Case Studies | Harvi',
  description: 'Explore Harvi IT Solutions production software portfolio: Enterprise logistics ERPs, real-time AI fraud detection engines, and multi-tenant healthcare CRMs.',
  alternates: {
    canonical: `${siteConfig.url}/portfolio`,
  },
  openGraph: {
    title: 'Engineering Portfolio & Production Case Studies | Harvi IT Solutions',
    description: 'Explore production projects and measurable client outcomes delivered across FinTech, HealthTech, and Supply Chain Logistics.',
    url: `${siteConfig.url}/portfolio`,
  },
};

const portfolioSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Harvi IT Solutions Portfolio & Case Studies",
  description: "Production case studies, technical architecture breakdowns, and client ROI metrics.",
  url: `${siteConfig.url}/portfolio`,
  publisher: {
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
  },
};

export default function PortfolioPage() {
  return (
    <div className="pt-24 bg-white">
      <JsonLd data={portfolioSchema} />

      {/* Header Banner */}
      <section className="py-16 md:py-24 bg-slate-50 border-b border-slate-200/60">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-100 text-primary-700 font-semibold text-xs uppercase tracking-widest mb-6">
            <Award className="w-3.5 h-3.5 mr-1.5" />
            Proven Client Outcomes
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Production Engineering Portfolio & Architecture Case Studies
          </h1>
          <p className="mt-6 text-xl text-slate-600 max-w-3xl mx-auto font-light leading-relaxed">
            Every deployment represents real business impact: database lockups eliminated, sub-second latency achieved, and millions saved in operational downtime.
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 max-w-4xl mx-auto">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
              <div className="text-3xl font-extrabold text-primary-600 font-mono">99.99%</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mt-1">Uptime Maintained</div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
              <div className="text-3xl font-extrabold text-primary-600 font-mono">280ms</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mt-1">AI Inference Latency</div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
              <div className="text-3xl font-extrabold text-primary-600 font-mono">85%</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mt-1">Bottlenecks Slashed</div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
              <div className="text-3xl font-extrabold text-primary-600 font-mono">$1.2M+</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mt-1">Downtime Costs Prevented</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects with Problem -> Architecture -> Result */}
      <Portfolio />

      {/* Client Feedback & Verified Proof */}
      <Testimonials />

      {/* Direct Contact & Scope Consultation */}
      <Contact />
    </div>
  );
}
