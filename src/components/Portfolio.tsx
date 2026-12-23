"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Cpu, AlertCircle, CheckCircle, ExternalLink } from 'lucide-react';
import Link from 'next/link';

interface CaseStudyPreview {
  slug: string;
  title: string;
  client: string;
  industry: string;
  problem: string;
  architecture: string;
  result: string;
  metrics: { label: string; value: string }[];
  tags: string[];
}

const flagshipCaseStudies: CaseStudyPreview[] = [
  {
    slug: 'global-logistics-erp',
    title: 'Modernizing a Global Freight & Logistics ERP',
    client: 'Nexus Global Logistics',
    industry: 'Supply Chain & Freight',
    problem: 'Legacy monolithic architecture caused 4-hour inventory reconciliation delays and frequent database locks during peak shipping seasons.',
    architecture: 'Deconstructed the monolith into event-driven Node.js microservices with Apache Kafka event streaming, PostgreSQL read-replicas, and Redis edge caching.',
    result: 'Reduced reconciliation latency from 4 hours to 36 seconds, achieved 99.99% system availability, and eliminated over $1.2M in annual operational downtime costs.',
    metrics: [
      { label: 'Latency Slashed', value: '85%' },
      { label: 'System Uptime', value: '99.99%' },
      { label: 'Cost Savings', value: '$1.2M' },
    ],
    tags: ['Node.js', 'PostgreSQL', 'Apache Kafka', 'Redis', 'Docker'],
  },
  {
    slug: 'fintech-predictive-ai',
    title: 'High-Throughput AI Anomaly & Fraud Engine',
    client: 'FinPulse Banking Hub',
    industry: 'Financial Technology',
    problem: 'Manual transaction inspection queues averaged 45 minutes per flagged transfer, resulting in high false-positives and checkout friction.',
    architecture: 'Architected a sub-300ms Python & FastAPI inference engine integrating vector embeddings (pgvector), automated risk scoring, and zero-trust audit logs.',
    result: 'Automated 94% of fraud detection without human intervention, slashed transaction review time from 45 minutes to 280ms, with zero security incidents.',
    metrics: [
      { label: 'Inference Speed', value: '280ms' },
      { label: 'Automated Accuracy', value: '94%' },
      { label: 'Breach Prevention', value: '100%' },
    ],
    tags: ['Python', 'FastAPI', 'pgvector', 'PyTorch', 'AWS ECS'],
  },
  {
    slug: 'enterprise-cloud-crm',
    title: 'Enterprise Multi-Tenant SaaS & Medical CRM',
    client: 'Aether Health Systems',
    industry: 'Healthcare Technology',
    problem: 'Fragmented patient records across legacy SQL databases caused 3.5s+ page load times and complex compliance reporting overhead.',
    architecture: 'Engineered an edge-rendered Next.js 16 App Router interface backed by a multi-tenant PostgreSQL schema with Row-Level Security (RLS) and HIPAA encryption.',
    result: 'Cut record retrieval latency by 70%, achieved a 98+ Core Web Vitals score, and attained 100% compliance pass on initial security audit.',
    metrics: [
      { label: 'Load Time Cut', value: '70%' },
      { label: 'Lighthouse Score', value: '98+' },
      { label: 'Audit Pass Rate', value: '100%' },
    ],
    tags: ['Next.js', 'TypeScript', 'PostgreSQL RLS', 'Tailwind', 'Vercel'],
  },
];

const Portfolio = () => {
  return (
    <section id="case-studies" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-100 text-primary-700 font-semibold text-xs uppercase tracking-widest mb-4">
              <TrendingUp className="w-3.5 h-3.5 mr-1.5" />
              Production Track Record
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              Featured Case Studies
            </h2>
            <p className="mt-4 text-slate-600 max-w-2xl text-lg font-light">
              Real architecture challenges solved with production-grade engineering and measurable business outcomes.
            </p>
          </div>
          <Link
            href="/case-studies"
            className="mt-6 md:mt-0 inline-flex items-center text-sm font-bold text-slate-900 hover:text-primary-600 transition-colors uppercase tracking-wider group"
          >
            <span>Explore All Case Studies</span>
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="space-y-8">
          {flagshipCaseStudies.map((study, index) => (
            <motion.div
              key={study.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl p-8 md:p-10 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Main Content: Problem -> Architecture -> Result */}
                <div className="lg:col-span-8 space-y-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-bold rounded-md uppercase tracking-wider">
                        {study.industry}
                      </span>
                      <span className="text-xs text-slate-400 font-medium">
                        Client: {study.client}
                      </span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900">
                      {study.title}
                    </h3>
                  </div>

                  {/* Problem -> Architecture -> Result Flow */}
                  <div className="space-y-4 pt-2">
                    <div className="flex items-start">
                      <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 mr-3 mt-0.5">
                        <AlertCircle className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Problem</h4>
                        <p className="text-slate-600 text-sm mt-0.5 leading-relaxed">{study.problem}</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center shrink-0 mr-3 mt-0.5">
                        <Cpu className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Architecture</h4>
                        <p className="text-slate-600 text-sm mt-0.5 leading-relaxed">{study.architecture}</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mr-3 mt-0.5">
                        <CheckCircle className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Measurable Result</h4>
                        <p className="text-slate-900 font-medium text-sm mt-0.5 leading-relaxed">{study.result}</p>
                      </div>
                    </div>
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {study.tags.map((tag, idx) => (
                      <span key={idx} className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Column: Key Metrics & Link */}
                <div className="lg:col-span-4 bg-slate-50 rounded-2xl p-6 border border-slate-100 flex flex-col justify-between h-full space-y-6">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                      Key Impact Metrics
                    </h4>
                    <div className="grid grid-cols-1 gap-4">
                      {study.metrics.map((metric, idx) => (
                        <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200/60 shadow-2xs">
                          <div className="text-2xl md:text-3xl font-extrabold text-primary-600 font-mono">
                            {metric.value}
                          </div>
                          <div className="text-xs font-medium text-slate-500 uppercase tracking-wide mt-1">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link
                    href={`/case-studies/${study.slug}`}
                    className="w-full inline-flex items-center justify-center px-5 py-3 bg-dark hover:bg-slate-800 text-white font-medium rounded-xl text-sm transition-colors shadow-sm group"
                  >
                    <span>Read Full Architecture Breakdown</span>
                    <ExternalLink className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;