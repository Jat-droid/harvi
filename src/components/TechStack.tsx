
"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Server, BrainCircuit, Cloud, Layers } from 'lucide-react';

interface TechItem {
  name: string;
  role?: string;
}

interface TechStackProps {
  title?: string;
  technologies?: TechItem[];
}

interface CategorizedStack {
  category: string;
  id: string;
  icon: React.ReactNode;
  description: string;
  items: { name: string; highlight: string }[];
}

const stackCategories: CategorizedStack[] = [
  {
    id: 'frontend',
    category: 'Frontend Architecture',
    icon: <Code className="w-4 h-4" />,
    description: 'Sub-second rendering, resilient component trees, and reactive state systems.',
    items: [
      { name: 'Next.js 16', highlight: 'App Router & Edge SSR' },
      { name: 'React 19', highlight: 'Server Components & Actions' },
      { name: 'TypeScript', highlight: 'End-to-End Type Safety' },
      { name: 'Tailwind CSS', highlight: 'Utility-First Design Tokens' },
      { name: 'Zustand / Redux', highlight: 'Deterministic State' },
      { name: 'Vite', highlight: 'Blazing Fast Bundling' },
    ],
  },
  {
    id: 'backend',
    category: 'Backend & Data',
    icon: <Server className="w-4 h-4" />,
    description: 'High-concurrency microservices, ACID compliance, and low-latency in-memory caching.',
    items: [
      { name: 'Node.js', highlight: 'Event-Driven Async IO' },
      { name: 'Python', highlight: 'Data Pipelines & Automation' },
      { name: 'Go', highlight: 'Ultra Low-Latency Services' },
      { name: 'PostgreSQL', highlight: 'Relational ACID Storage' },
      { name: 'Redis', highlight: 'Sub-Millisecond Caching' },
      { name: 'GraphQL / REST', highlight: 'Type-Safe API Contracts' },
    ],
  },
  {
    id: 'ai-ml',
    category: 'AI & Machine Learning',
    icon: <BrainCircuit className="w-4 h-4" />,
    description: 'Autonomous agents, retrieval-augmented generation (RAG), and private vector databases.',
    items: [
      { name: 'OpenAI API', highlight: 'GPT-4o & Function Calling' },
      { name: 'LangChain', highlight: 'Multi-Agent Orchestration' },
      { name: 'Llama 3 / Mistral', highlight: 'Private Local LLMs' },
      { name: 'pgvector / Pinecone', highlight: 'High-Dimensional Embeddings' },
      { name: 'PyTorch', highlight: 'Custom Fine-Tuning' },
      { name: 'Hugging Face', highlight: 'Open-Source Model Hub' },
    ],
  },
  {
    id: 'cloud-devops',
    category: 'Cloud & DevOps',
    icon: <Cloud className="w-4 h-4" />,
    description: 'Automated CI/CD pipelines, container orchestration, and zero-downtime rollouts.',
    items: [
      { name: 'Amazon Web Services', highlight: 'ECS, RDS, S3, Lambda' },
      { name: 'Docker', highlight: 'Reproducible Container Images' },
      { name: 'Kubernetes', highlight: 'Automated Elastic Scaling' },
      { name: 'Vercel', highlight: 'Global Edge Network Delivery' },
      { name: 'Terraform', highlight: 'Infrastructure as Code' },
      { name: 'GitHub Actions', highlight: 'Automated CI/CD Workflows' },
    ],
  },
];

const TechStack = ({ title = "Battle-Tested Technology Stack", technologies }: TechStackProps) => {
  const [activeCategory, setActiveCategory] = useState(stackCategories[0].id);

  // If a specific technology array is passed (e.g. from service subpages), render the compact pill view
  if (technologies && technologies.length > 0) {
    return (
      <section className="py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-10">{title}</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {technologies.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="px-6 py-3 bg-white border border-slate-200 rounded-full shadow-sm text-slate-700 font-medium hover:border-primary-500 hover:text-primary-600 transition-colors cursor-default"
              >
                {tech.name}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Interactive Categorized Tabbed View for Homepage
  const activeStack = stackCategories.find((cat) => cat.id === activeCategory) || stackCategories[0];

  return (
    <section id="tech-stack" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-100 text-primary-700 font-semibold text-xs uppercase tracking-widest mb-4">
            <Layers className="w-3.5 h-3.5 mr-1.5" />
            Engineering Foundation
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Categorized Tech Stack
          </h2>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-lg font-light">
            We build exclusively with modern, industry-standard languages and frameworks that guarantee long-term maintainability.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-12 p-2 bg-slate-200/60 rounded-2xl max-w-2xl mx-auto">
          {stackCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center px-4 py-2.5 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                role="tab"
                aria-selected={isActive}
              >
                <span className={`mr-1.5 ${isActive ? 'text-primary-600' : 'text-slate-400'}`}>
                  {cat.icon}
                </span>
                {cat.category.split(' ')[0]}
              </button>
            );
          })}
        </div>

        {/* Selected Stack Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStack.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="max-w-5xl mx-auto"
          >
            <div className="text-center mb-8">
              <h3 className="text-xl font-bold text-slate-900">{activeStack.category}</h3>
              <p className="text-slate-500 text-sm mt-1">{activeStack.description}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeStack.items.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs hover:border-primary-400 hover:shadow-sm transition-all"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <h4 className="font-bold text-slate-900 text-base">{item.name}</h4>
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  </div>
                  <div className="text-xs text-primary-600 font-medium">
                    {item.highlight}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default TechStack;