import { Metadata } from 'next';
import Link from 'next/link';
import Services from '../../components/Services';
import TechStack from '../../components/TechStack';
import WhyUs from '../../components/WhyUs';
import Contact from '../../components/Contact';
import JsonLd from '../../components/JsonLd';
import { siteConfig } from '../../config/site';
import { Bot, Globe, Smartphone, Database, Layers, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Enterprise Engineering Services | AI, Web, Mobile & ERP | Harvi',
  description: 'Explore Harvi IT Solutions engineering services: Custom AI agents, sub-second Next.js web applications, native iOS/Android mobile apps, and distributed ERP architectures.',
  alternates: {
    canonical: `${siteConfig.url}/services`,
  },
  openGraph: {
    title: 'Enterprise Engineering Services | Harvi IT Solutions',
    description: 'High-velocity software engineering: Custom AI solutions, Next.js web architectures, cross-platform mobile apps, and enterprise ERP systems.',
    url: `${siteConfig.url}/services`,
  },
};

const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Harvi IT Solutions Engineering Services",
  description: "Enterprise IT solutions, custom software, mobile app development, and AI engineering.",
  itemListElement: [
    {
      "@type": "Service",
      position: 1,
      name: "AI Solutions & Neural Intelligence",
      description: "Custom Large Language Models, RAG Architectures & Predictive Machine Learning.",
      url: `${siteConfig.url}/services/ai-solutions`,
    },
    {
      "@type": "Service",
      position: 2,
      name: "Precision Web Architecture",
      description: "Sub-Second Edge-Rendered React & Next.js Enterprise Web Applications.",
      url: `${siteConfig.url}/services/web-development`,
    },
    {
      "@type": "Service",
      position: 3,
      name: "Cross-Platform & Native Mobile Engineering",
      description: "Fluid, High-Throughput iOS & Android Applications.",
      url: `${siteConfig.url}/services/mobile-app-development`,
    },
    {
      "@type": "Service",
      position: 4,
      name: "Custom Software & Enterprise ERP / CRM Nodes",
      description: "Distributed Backend Architectures, Real-Time Sync & Legacy Modernization.",
      url: `${siteConfig.url}/services/software-development`,
    },
  ],
};

const serviceHighlights = [
  {
    icon: <Bot className="w-6 h-6 text-primary-600" />,
    title: "AI Solutions",
    subtitle: "Autonomous Agents & RAG",
    description: "Production LLM agents, private vector search embeddings, automated decision nodes, and predictive analytics pipelines.",
    slug: "/services/ai-solutions",
  },
  {
    icon: <Globe className="w-6 h-6 text-primary-600" />,
    title: "Web Architecture",
    subtitle: "Next.js & Headless Systems",
    description: "Sub-second edge rendering, Core Web Vitals 95+ scores, headless CMS integrations, and micro-frontend architectures.",
    slug: "/services/web-development",
  },
  {
    icon: <Smartphone className="w-6 h-6 text-primary-600" />,
    title: "Mobile Apps",
    subtitle: "iOS & Android Engineering",
    description: "Cross-platform React Native and Flutter applications with offline-first SQLite synchronization and biometric security.",
    slug: "/services/mobile-app-development",
  },
  {
    icon: <Database className="w-6 h-6 text-primary-600" />,
    title: "Custom Software & ERP",
    subtitle: "Distributed Cloud Backends",
    description: "Modular ERP nodes, real-time Kafka event streams, ACID-compliant relational schemas, and legacy system refactoring.",
    slug: "/services/software-development",
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-24 bg-white">
      <JsonLd data={servicesSchema} />

      {/* Hero Header */}
      <section className="py-16 md:py-24 bg-slate-50 border-b border-slate-200/60">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-100 text-primary-700 font-semibold text-xs uppercase tracking-widest mb-6">
            <Layers className="w-3.5 h-3.5 mr-1.5" />
            Full-Stack Technology Suite
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Enterprise Technology & Software Engineering Capabilities
          </h1>
          <p className="mt-6 text-xl text-slate-600 max-w-3xl mx-auto font-light leading-relaxed">
            We partner with CTOs, product managers, and founders to architect high-reliability digital platforms. Discover our core disciplines below.
          </p>

          {/* Quick-Nav Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12 text-left">
            {serviceHighlights.map((highlight, idx) => (
              <Link
                key={idx}
                href={highlight.slug}
                className="p-5 bg-white rounded-2xl border border-slate-200/80 shadow-2xs hover:border-primary-400 hover:shadow-md transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    {highlight.icon}
                  </div>
                  <h2 className="font-bold text-slate-900 text-base">{highlight.title}</h2>
                  <div className="text-xs text-primary-600 font-medium mb-2">{highlight.subtitle}</div>
                  <p className="text-xs text-slate-500 leading-relaxed">{highlight.description}</p>
                </div>
                <div className="mt-4 flex items-center text-xs font-bold text-primary-600 group-hover:text-primary-700">
                  <span>View Technical Specs</span>
                  <ArrowRight className="ml-1 w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Matrix */}
      <Services />

      {/* Why Choose Harvi Section */}
      <WhyUs />

      {/* Complete Tech Stack */}
      <TechStack />

      {/* Direct Contact Form */}
      <Contact />
    </div>
  );
}
