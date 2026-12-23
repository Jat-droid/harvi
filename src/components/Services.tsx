"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Globe, Smartphone, Database, CheckCircle2, ArrowRight, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import Link from 'next/link';

interface ServiceItem {
  id: string;
  tabLabel: string;
  icon: React.ReactNode;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  techStack: string[];
  timeline: string;
  architectureHighlight: string;
  slug: string;
}

const serviceData: ServiceItem[] = [
  {
    id: 'ai-solutions',
    tabLabel: 'AI Solutions',
    icon: <Bot className="w-5 h-5" />,
    title: 'Enterprise AI Solutions & Autonomous Agents',
    tagline: 'Custom Large Language Models, RAG Architectures & Predictive Machine Learning',
    description: 'We design and deploy production-ready AI systems that automate mission-critical workflows, extract real-time intelligence from unstructured corporate documents, and generate measurable ROI without data leakage.',
    deliverables: [
      'Custom LLM Fine-Tuning & Quantized Model Deployments',
      'Retrieval-Augmented Generation (RAG) with Vector Databases',
      'Autonomous Multi-Agent Workflows & Decision Engines',
      'Predictive Analytics & Anomaly Detection Pipelines',
      'Enterprise Guardrails, Zero-Data Retention & Privacy Controls'
    ],
    techStack: ['Python', 'FastAPI', 'PyTorch', 'LangChain', 'pgvector / Pinecone', 'OpenAI API / Llama 3'],
    timeline: '4 – 8 Weeks Delivery',
    architectureHighlight: 'Zero-data retention with sub-300ms vector search latency',
    slug: '/services/ai-solutions'
  },
  {
    id: 'web-development',
    tabLabel: 'Web Development',
    icon: <Globe className="w-5 h-5" />,
    title: 'Precision Web Architecture & Headless Platforms',
    tagline: 'Sub-Second Edge-Rendered React & Next.js Enterprise Web Applications',
    description: 'We engineer high-performance web platforms built for speed, global reach, and Core Web Vitals perfection. Engineered using modern headless architectures to guarantee maximum search visibility and conversion rates.',
    deliverables: [
      'Next.js 16 App Router & Edge Server-Side Rendering (SSR)',
      'Headless CMS Integration (Contentful, Sanity, Strapi)',
      'Core Web Vitals 95+ Audit & Sub-100ms LCP Targets',
      'Micro-Frontend Architecture for High-Scale Teams',
      'Advanced Edge Caching, CDN Propagation & Zero-Downtime CI/CD'
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel Edge', 'GraphQL / REST'],
    timeline: '4 – 10 Weeks Delivery',
    architectureHighlight: 'Edge-rendered SSR with guaranteed 95+ Lighthouse score',
    slug: '/services/web-development'
  },
  {
    id: 'mobile-app-development',
    tabLabel: 'Mobile Apps',
    icon: <Smartphone className="w-5 h-5" />,
    title: 'Cross-Platform & Native Mobile Engineering',
    tagline: 'Fluid, High-Throughput iOS & Android Applications',
    description: 'We develop secure, feature-rich mobile apps with native hardware performance. From biometric security to offline-first synchronization, we create mobile experiences that retain enterprise and consumer users.',
    deliverables: [
      'Cross-Platform iOS & Android Deployments (React Native / Flutter)',
      'Offline-First Local SQLite Architecture & Two-Way Sync',
      'Hardware Sensor Integration, Camera SDKs & Biometric Auth',
      'High-Reliability Background Push Notification Engines',
      'End-to-End App Store & Google Play Certification Management'
    ],
    techStack: ['React Native', 'Flutter', 'TypeScript', 'Swift / Kotlin', 'SQLite', 'Firebase / Supabase'],
    timeline: '6 – 12 Weeks Delivery',
    architectureHighlight: '60fps native gestures with instant offline-to-cloud synchronization',
    slug: '/services/mobile-app-development'
  },
  {
    id: 'software-development',
    tabLabel: 'Custom Software & ERP',
    icon: <Database className="w-5 h-5" />,
    title: 'Custom Software & Enterprise ERP / CRM Nodes',
    tagline: 'Distributed Backend Architectures, Real-Time Sync & Legacy Modernization',
    description: 'We architect mission-critical backend systems, internal tools, and modular ERP/CRM networks that eliminate operational silos, automate manual reconciliation, and withstand enterprise-scale concurrency.',
    deliverables: [
      'Modular ERP Systems (Inventory, Order Fulfillment, Invoicing)',
      'AI-Powered CRM Hubs with Predictive Lead Scoring',
      'High-Concurrency Microservices & Event-Driven Message Brokers',
      'Granular Role-Based Access Control (RBAC) & Audit Trails',
      'Legacy Monolith Deconstruction & Zero-Downtime Database Migrations'
    ],
    techStack: ['Node.js', 'Go', 'Python', 'PostgreSQL', 'Redis', 'Docker / Kubernetes', 'AWS'],
    timeline: '8 – 16 Weeks Delivery',
    architectureHighlight: 'ACID-compliant distributed transactions with 99.99% availability',
    slug: '/services/software-development'
  }
];

const Services = () => {
  const [activeTab, setActiveTab] = useState(serviceData[0].id);
  const activeService = serviceData.find((s) => s.id === activeTab) || serviceData[0];

  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-100 text-primary-700 font-semibold text-xs uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            Core Capabilities
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Interactive Service Matrix
          </h2>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-lg font-light">
            Modular engineering solutions built to replace legacy technical debt with scalable, high-velocity infrastructure.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 mb-12 p-2 bg-slate-100/80 rounded-2xl max-w-3xl mx-auto border border-slate-200/60">
          {serviceData.map((service) => {
            const isActive = activeTab === service.id;
            return (
              <button
                key={service.id}
                onClick={() => setActiveTab(service.id)}
                className={`flex items-center px-5 py-3 rounded-xl font-medium text-sm transition-all duration-200 ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                }`}
                aria-selected={isActive}
                role="tab"
              >
                <span className={`mr-2 ${isActive ? 'text-primary-600' : 'text-slate-400'}`}>
                  {service.icon}
                </span>
                {service.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Active Tab Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="bg-slate-50 border border-slate-200/80 rounded-3xl p-8 md:p-12 shadow-sm mb-16"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Details */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 text-xs font-bold rounded-md uppercase tracking-wider mb-3">
                    {activeService.tagline}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900">
                    {activeService.title}
                  </h3>
                </div>

                <p className="text-slate-600 text-base md:text-lg leading-relaxed">
                  {activeService.description}
                </p>

                {/* Key Deliverables */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Included Deliverables
                  </h4>
                  <ul className="space-y-2.5">
                    {activeService.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start text-sm md:text-base text-slate-700">
                        <CheckCircle2 className="w-5 h-5 text-primary-600 shrink-0 mr-3 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column: Technical Spec Box */}
              <div className="lg:col-span-5 bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                    Core Tech Stack
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeService.techStack.map((tech, idx) => (
                      <span key={idx} className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg border border-slate-200/60">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <div className="flex items-center text-sm text-slate-600">
                    <Zap className="w-4 h-4 text-amber-500 mr-2 shrink-0" />
                    <span><strong>Timeline:</strong> {activeService.timeline}</span>
                  </div>
                  <div className="flex items-center text-sm text-slate-600">
                    <ShieldCheck className="w-4 h-4 text-emerald-500 mr-2 shrink-0" />
                    <span><strong>Architecture:</strong> {activeService.architectureHighlight}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href={activeService.slug}
                    className="w-full inline-flex items-center justify-center px-6 py-3.5 bg-dark hover:bg-slate-800 text-white font-medium rounded-xl text-sm transition-colors shadow-sm group"
                  >
                    <span>Explore Complete {activeService.tabLabel} Scope</span>
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* 4-Card Overview Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceData.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-6 bg-slate-50 hover:bg-white rounded-2xl border border-slate-200/80 hover:border-primary-300 transition-all duration-300 hover:shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 bg-primary-100 text-primary-600 rounded-xl flex items-center justify-center mb-4">
                  {service.icon}
                </div>
                <h4 className="font-bold text-slate-900 text-lg mb-2">{service.tabLabel}</h4>
                <p className="text-slate-600 text-xs leading-relaxed mb-4 line-clamp-3">
                  {service.description}
                </p>
              </div>
              <Link
                href={service.slug}
                className="inline-flex items-center text-xs font-bold text-primary-600 hover:text-primary-700 tracking-wide mt-2"
              >
                <span>Read technical spec</span>
                <ArrowRight className="ml-1 w-3.5 h-3.5" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;