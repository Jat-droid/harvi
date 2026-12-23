import React from 'react';

export interface FAQItem {
  question: string;
  answer: React.ReactNode;
}

export const defaultBuyerFaqs: FAQItem[] = [
  {
    question: "How does Harvi structure project pricing, contracts, and minimum engagements?",
    answer: "We offer two transparent models: (1) Fixed-Price Milestone Contracts for well-defined PRDs, where deliverables, schedules, and costs are fixed before coding begins; and (2) Dedicated Agile Engineering Pods (Senior Full-Stack, Lead Architect, QA) billed bi-weekly for scaling companies with evolving product roadmaps. Typical minimum engagements start at $10k–$15k for targeted MVPs and specialized enterprise modules."
  },
  {
    question: "Who owns the source code, intellectual property, and infrastructure assets?",
    answer: "You own 100% of all intellectual property, source code, designs, and Dockerfiles from day one. All copyright and rights are assigned directly to your company upon milestone delivery. We work inside your GitHub/GitLab organizations and cloud environments with zero proprietary vendor lock-in."
  },
  {
    question: "What enterprise security standards, data privacy protocols, and compliance frameworks do you enforce?",
    answer: "We adhere strictly to OWASP Top 10 security standards, SOC 2 Type II best practices, GDPR compliance, and HIPAA safeguards. All network communication is encrypted with TLS 1.3 in transit and AES-256 at rest. We implement zero-trust role-based access control (RBAC), conduct automated dependency audits, and perform automated vulnerability penetration testing prior to production rollout."
  },
  {
    question: "Do you offer post-launch support, 24/7 monitoring, and SLA maintenance retainers?",
    answer: "Yes. We provide tiered monthly SLA maintenance retainers featuring 99.9% uptime targets, 24/7 proactive telemetry monitoring (Datadog/CloudWatch), automated backup verifications, security patch management, and a guaranteed 1-hour critical response window for Sev-1 incidents."
  },
  {
    question: "How fast can Harvi architect and deliver a production-ready MVP or feature release?",
    answer: "Our standardized 5-stage lifecycle delivers full production-grade MVPs within 6 to 10 weeks. For urgent integrations, engineering sprints commence within 5 business days of PRD sign-off, utilizing two-week agile sprint iterations with ephemeral staging previews on every pull request."
  },
  {
    question: "How does our internal engineering and product leadership team collaborate with Harvi?",
    answer: "We operate as an extension of your team. You receive direct access to our senior lead engineers via dedicated Slack or Microsoft Teams channels, weekly sprint demo sessions, shared Jira/Linear roadmaps, and daily GitHub pull request reviews. You are never filtered through non-technical account managers."
  }
];
