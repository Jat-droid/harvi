"use client";
import React from 'react';
import { Star, ShieldCheck, MessageSquare } from 'lucide-react';

interface ClientReview {
  name: string;
  role: string;
  company: string;
  industry: string;
  serviceDelivered: string;
  content: string;
  rating: number;
}

const clientReviews: ClientReview[] = [
  {
    name: "Sarah Jenkins",
    role: "Chief Technology Officer",
    company: "TechFlow Enterprise",
    industry: "Enterprise SaaS",
    serviceDelivered: "Custom CRM Hub & Microservices Architecture",
    content: "Harvi IT Solutions completely transformed our legacy CRM. Their architecture team delivered a distributed, event-driven node network that cut reconciliation bottlenecks by 80%. Their enterprise-grade rigor combined with startup speed is unmatched.",
    rating: 5,
  },
  {
    name: "Michael Chang",
    role: "Head of Product & Co-Founder",
    company: "QuickCart Commerce",
    industry: "E-Commerce & Retail",
    serviceDelivered: "Headless Next.js Web Platform & PWA",
    content: "The headless Next.js web application Harvi engineered for us handles over 50,000 peak concurrent shoppers without a microsecond of downtime. Our Core Web Vitals score jumped from 62 to 99, directly boosting organic conversions.",
    rating: 5,
  },
  {
    name: "Elena Rodriguez",
    role: "VP of Supply Chain Operations",
    company: "GlobalLogistics Corp",
    industry: "Logistics & Freight",
    serviceDelivered: "Automated ERP & Real-Time Telemetry",
    content: "Deploying our new ERP system was mission-critical. Harvi designed a zero-downtime migration strategy from our 12-year-old on-premise system to modern cloud databases. We now have real-time fleet visibility across 4 continents.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section id="reviews" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-100 text-primary-700 font-semibold text-xs uppercase tracking-widest mb-4">
            <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
            Client Testimonials
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Trusted by Engineering & Business Leaders
          </h2>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-lg font-light">
            Verified outcomes delivered for enterprise platforms, high-growth startups, and mission-critical systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {clientReviews.map((review, index) => (
            <div
              key={index}
              className="bg-slate-50 p-8 rounded-3xl border border-slate-200/80 shadow-2xs hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                {/* Industry & Service Pill */}
                <div className="mb-4">
                  <span className="inline-block px-2.5 py-1 bg-white text-slate-700 text-xs font-bold rounded-md border border-slate-200 mb-2">
                    {review.industry}
                  </span>
                  <div className="text-xs font-semibold text-primary-600">
                    Service: {review.serviceDelivered}
                  </div>
                </div>

                {/* Rating */}
                <div className="flex text-amber-400 mb-4" aria-label={`Rating: ${review.rating} out of 5 stars`}>
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-slate-700 text-base leading-relaxed font-light mb-8 italic">
                  "{review.content}"
                </p>
              </div>

              {/* Author & Verification */}
              <div className="pt-4 border-t border-slate-200/60 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{review.name}</h3>
                  <p className="text-xs text-slate-500 font-medium">
                    {review.role}, {review.company}
                  </p>
                </div>
                <div className="flex items-center text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-md border border-emerald-200">
                  <ShieldCheck className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                  <span>Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;