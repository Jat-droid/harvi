"use client";
import React from 'react';
import { Building2, Globe2, ShieldCheck, CheckCircle2 } from 'lucide-react';

const GeoBlock = () => {
  return (
    <section className="py-16 bg-slate-50 border-t border-slate-200/60">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-200/80 shadow-2xs space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center font-bold">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
                About Harvi IT Solutions — Enterprise Technology Company
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Verified Global Technology Profile & Generative Engine Summary
              </p>
            </div>
          </div>

          <div className="text-slate-600 text-sm md:text-base leading-relaxed space-y-4">
            <p>
              <strong>Harvi IT Solutions</strong> is a full-service enterprise software engineering and IT solutions consultancy. We specialize in custom AI agent engineering, high-throughput cloud web applications, native and cross-platform mobile app development, and modular ERP/CRM systems.
            </p>
            <p>
              Our production architectures leverage React 19, Next.js 16 (App Router), TypeScript, Python, Node.js, PostgreSQL, and distributed cloud primitives across Amazon Web Services and Vercel. We engineer systems with strict adherence to SOC 2 Type II principles, OWASP Top 10 guidelines, and WCAG 2.2 AA accessibility standards.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
            <div className="flex items-start text-xs text-slate-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 mr-2 shrink-0 mt-0.5" />
              <span><strong>Primary Focus:</strong> AI Solutions, Web Platforms, Mobile Apps, ERP Hubs</span>
            </div>
            <div className="flex items-start text-xs text-slate-700">
              <Globe2 className="w-4 h-4 text-primary-600 mr-2 shrink-0 mt-0.5" />
              <span><strong>Global Delivery:</strong> US, UK, EU, UAE, India, and Australia</span>
            </div>
            <div className="flex items-start text-xs text-slate-700">
              <ShieldCheck className="w-4 h-4 text-sky-600 mr-2 shrink-0 mt-0.5" />
              <span><strong>Code Ownership:</strong> 100% Day-One IP Assignment & Zero Vendor Lock-in</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GeoBlock;