"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileSearch, Layout, Code2, ShieldAlert, Rocket, CheckCircle2, Clock, Calendar } from 'lucide-react';

interface ProcessPhase {
  number: string;
  phase: string;
  title: string;
  timeline: string;
  icon: React.ReactNode;
  summary: string;
  deliverables: string[];
}

const lifecyclePhases: ProcessPhase[] = [
  {
    number: '01',
    phase: 'Phase 1',
    title: 'Discovery & PRD Workshop',
    timeline: 'Week 1 – 2',
    icon: <FileSearch className="w-6 h-6" />,
    summary: 'We analyze your core business objectives, audit legacy technical dependencies, define user personas, and formulate a comprehensive Product Requirements Document (PRD).',
    deliverables: [
      'Technical Product Requirements Document (PRD)',
      'API Contract & Data Flow Architecture Maps',
      'Security, Privacy & Compliance Roadmap',
      'Milestone-Based Fixed-Price Timeline'
    ]
  },
  {
    number: '02',
    phase: 'Phase 2',
    title: 'System Architecture & Prototyping',
    timeline: 'Week 2 – 3',
    icon: <Layout className="w-6 h-6" />,
    summary: 'We model the database schema, select the optimal cloud infrastructure primitives, establish security guardrails, and design interactive clickable wireframes.',
    deliverables: [
      'Database Entity-Relationship Diagrams (ERD)',
      'Cloud Architecture & Infrastructure as Code (Terraform)',
      'Interactive Figma Prototypes & Design Tokens',
      'Zero-Trust Auth & Role-Based Access Matrix'
    ]
  },
  {
    number: '03',
    phase: 'Phase 3',
    title: 'Agile Development Sprints',
    timeline: 'Week 4 – 8',
    icon: <Code2 className="w-6 h-6" />,
    summary: 'Two-week sprint cycles with continuous integration, automated unit testing, branch preview environments on every pull request, and transparent weekly demo calls.',
    deliverables: [
      'Ephemeral Preview Deployments per Pull Request',
      'Automated Test Suites (Unit, Integration, Component)',
      'Direct Slack/Teams Senior Engineer Access',
      'Bi-Weekly Sprint Demos & Velocity Reports'
    ]
  },
  {
    number: '04',
    phase: 'Phase 4',
    title: 'Automated QA & Security Hardening',
    timeline: 'Week 8 – 9',
    icon: <ShieldAlert className="w-6 h-6" />,
    summary: 'Rigorous automated end-to-end testing, high-concurrency load simulations, vulnerability penetration testing, and WCAG 2.2 AA accessibility verification.',
    deliverables: [
      'Simulated Load Testing (10k+ Concurrent Users)',
      'Third-Party Vulnerability & Penetration Audit Report',
      'WCAG 2.2 AA Accessibility & Screen-Reader Verification',
      'Core Web Vitals & Sub-Second LCP Performance Tuning'
    ]
  },
  {
    number: '05',
    phase: 'Phase 5',
    title: 'Cloud Deployment & 24/7 Telemetry',
    timeline: 'Week 10+',
    icon: <Rocket className="w-6 h-6" />,
    summary: 'Zero-downtime blue/green production deployment, global CDN propagation, database replication failovers, and 24/7 proactive telemetry monitoring.',
    deliverables: [
      'Zero-Downtime Blue/Green Production Cutover',
      'Global Edge CDN Caching & DNS Optimization',
      'Real-Time Telemetry, Logging & Error Alerting',
      '99.9% Uptime SLA Handover & Maintenance Retainer'
    ]
  }
];

const Process = () => {
  const [selectedPhase, setSelectedPhase] = useState(0);

  return (
    <section id="process" className="py-24 bg-dark text-white relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-900/60 border border-primary-500/30 text-primary-300 font-semibold text-xs uppercase tracking-widest mb-4">
            <Clock className="w-3.5 h-3.5 mr-1.5" />
            Engineering Lifecycle
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Our 5-Stage Engineering Workflow
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto text-lg font-light">
            From initial PRD to production telemetry: a transparent, week-by-week development methodology engineered for predictable delivery.
          </p>
        </div>

        {/* Phase Timeline Stepper */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-12">
          {lifecyclePhases.map((phase, index) => {
            const isSelected = selectedPhase === index;
            return (
              <button
                key={phase.number}
                onClick={() => setSelectedPhase(index)}
                className={`p-4 rounded-2xl text-left border transition-all duration-200 flex flex-col justify-between ${
                  isSelected
                    ? 'bg-primary-950/80 border-primary-500 shadow-lg shadow-primary-950'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-bold uppercase tracking-wider ${isSelected ? 'text-primary-400' : 'text-slate-500'}`}>
                    {phase.phase}
                  </span>
                  <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${isSelected ? 'bg-primary-500/20 text-primary-300' : 'bg-slate-800 text-slate-400'}`}>
                    {phase.timeline}
                  </span>
                </div>
                <div className={`text-sm font-bold line-clamp-1 ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                  {phase.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Phase Detail Showcase */}
        <motion.div
          key={selectedPhase}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-slate-900/80 border border-slate-800 rounded-3xl p-8 md:p-12 mb-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary-500/20 text-primary-400 flex items-center justify-center border border-primary-500/30">
                  {lifecyclePhases[selectedPhase].icon}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs uppercase tracking-widest text-primary-400 font-bold">
                      {lifecyclePhases[selectedPhase].phase}
                    </span>
                    <span className="text-slate-600">•</span>
                    <span className="text-xs text-slate-400 flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      {lifecyclePhases[selectedPhase].timeline}
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-white">
                    {lifecyclePhases[selectedPhase].title}
                  </h3>
                </div>
              </div>

              <p className="text-slate-300 text-base md:text-lg leading-relaxed font-light">
                {lifecyclePhases[selectedPhase].summary}
              </p>
            </div>

            <div className="lg:col-span-5 bg-slate-950/70 p-6 md:p-8 rounded-2xl border border-slate-800">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                Milestone Deliverables
              </h4>
              <ul className="space-y-3">
                {lifecyclePhases[selectedPhase].deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-primary-400 shrink-0 mr-3 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* 5-Column High-Level Visual Flow */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 pt-4 border-t border-slate-800/80">
          {lifecyclePhases.map((phase) => (
            <div key={phase.number} className="space-y-2">
              <div className="text-2xl font-black text-slate-700 font-mono">
                {phase.number}
              </div>
              <h4 className="text-sm font-bold text-slate-200">{phase.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                {phase.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;