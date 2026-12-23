"use client";
import React from 'react';
import { Shield, Check, X, Minus, Sparkles } from 'lucide-react';

interface ComparisonRow {
  dimension: string;
  harvi: string;
  agency: string;
  freelancer: string;
}

const comparisonData: ComparisonRow[] = [
  {
    dimension: 'Code & IP Ownership',
    harvi: '100% Day-One Transfer. Full Git commit history, raw source files, and Dockerfiles under your account.',
    agency: 'Vendor lock-in with proprietary agency frameworks, delayed handoffs, or recurring license fees.',
    freelancer: 'Ambiguous IP rights, fragmented local files, and undocumented dependencies.'
  },
  {
    dimension: 'CI/CD & Automated Testing',
    harvi: 'Automated multi-stage pipelines: static linting, unit/E2E test suites, and preview staging on every PR.',
    agency: 'Manual deployment scripts, quarterly manual QA rounds, and high risk of staging regressions.',
    freelancer: 'Direct FTP/SSH deploys to production without automated test coverage.'
  },
  {
    dimension: 'Post-Launch SLA & Support',
    harvi: 'Guaranteed 99.9% uptime SLA, 24/7 telemetry monitoring, and dedicated Slack/Teams lead engineer channel.',
    agency: 'Slow ticketing portal with 48h+ wait times, rigid change orders, and tier-1 support barriers.',
    freelancer: 'No guaranteed SLA; high availability risk and single point of developer failure.'
  },
  {
    dimension: 'Latency & Performance Targets',
    harvi: 'Sub-100ms global Edge CDN propagation, Core Web Vitals 95+ score, and optimized asset bundles.',
    agency: 'Bloated third-party theme wrappers, unoptimized databases, and slow 3s+ LCP times.',
    freelancer: 'Basic shared hosting configuration with minimal caching or CDN tuning.'
  }
];

const WhyUs = () => {
  return (
    <section id="why-us" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-100 text-primary-700 font-semibold text-xs uppercase tracking-widest mb-4">
            <Shield className="w-3.5 h-3.5 mr-1.5" />
            Competitive Advantage
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Why Engineering Teams Choose Harvi
          </h2>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-lg font-light">
            How Harvi IT Solutions compares to traditional software agencies and independent freelancers.
          </p>
        </div>

        {/* Desktop Comparison Table */}
        <div className="hidden lg:block overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="py-5 px-6 text-sm font-bold text-slate-500 uppercase tracking-wider w-1/4">
                  Evaluation Dimension
                </th>
                <th className="py-5 px-6 text-sm font-extrabold text-primary-600 uppercase tracking-wider w-1/3 bg-primary-50/50 border-x border-primary-100">
                  <div className="flex items-center">
                    <Sparkles className="w-4 h-4 mr-1.5 text-primary-600" />
                    Harvi IT Solutions
                  </div>
                </th>
                <th className="py-5 px-6 text-sm font-bold text-slate-500 uppercase tracking-wider w-1/5">
                  Traditional Agencies
                </th>
                <th className="py-5 px-6 text-sm font-bold text-slate-500 uppercase tracking-wider w-1/5">
                  Freelancers / Contract
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {comparisonData.map((row, index) => (
                <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-6 px-6 font-bold text-slate-900 text-sm align-top">
                    {row.dimension}
                  </td>
                  <td className="py-6 px-6 text-sm text-slate-900 bg-primary-50/20 border-x border-primary-100/60 align-top">
                    <div className="flex items-start">
                      <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mr-3 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-medium leading-relaxed">{row.harvi}</span>
                    </div>
                  </td>
                  <td className="py-6 px-6 text-sm text-slate-600 align-top">
                    <div className="flex items-start">
                      <div className="w-5 h-5 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 mr-3 mt-0.5">
                        <Minus className="w-3.5 h-3.5" />
                      </div>
                      <span className="leading-relaxed">{row.agency}</span>
                    </div>
                  </td>
                  <td className="py-6 px-6 text-sm text-slate-600 align-top">
                    <div className="flex items-start">
                      <div className="w-5 h-5 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center shrink-0 mr-3 mt-0.5">
                        <X className="w-3.5 h-3.5" />
                      </div>
                      <span className="leading-relaxed">{row.freelancer}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile & Tablet Card Layout */}
        <div className="lg:hidden space-y-6">
          {comparisonData.map((row, index) => (
            <div key={index} className="p-6 bg-slate-50 rounded-2xl border border-slate-200">
              <h3 className="font-extrabold text-slate-900 text-lg mb-4">{row.dimension}</h3>
              
              <div className="space-y-4">
                <div className="p-4 bg-primary-50/60 rounded-xl border border-primary-200/60">
                  <div className="text-xs font-bold text-primary-700 uppercase tracking-wider mb-1 flex items-center">
                    <Check className="w-3.5 h-3.5 mr-1" />
                    Harvi IT Solutions
                  </div>
                  <p className="text-slate-900 font-medium text-sm leading-relaxed">{row.harvi}</p>
                </div>

                <div className="p-4 bg-white rounded-xl border border-slate-200">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Traditional Agencies
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">{row.agency}</p>
                </div>

                <div className="p-4 bg-white rounded-xl border border-slate-200">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Freelancers / Contractors
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">{row.freelancer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;