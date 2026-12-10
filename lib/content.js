import { Code, Cpu, Globe, Server, Shield, Smartphone } from "lucide-react";

export const quoteFormUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSdxnawwYNQcVElAvtYUi3yJ9H1itO-Wq0rtuy5iGOn-3CMihw/viewform";

export const contact = {
  email: "nexttab.solution@gmail.com",
  phone: "+254 112 922 255",
  phoneHref: "tel:+254112922255",
  location: "Nairobi, Kenya",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const services = [
  {
    id: "web",
    icon: Code,
    title: "Web Development",
    summary:
      "Custom web platforms for e-commerce, SaaS, enterprise portals, and SME dashboards — built to scale from day one.",
    details:
      "We build web solutions for every business size: customer-facing storefronts for commerce brands, SaaS dashboards for startups, internal enterprise portals, and SME management systems. Built with React, Next.js, and Node.js — performant, secure, and maintainable.",
  },
  {
    id: "cloud",
    icon: Server,
    title: "Cloud Solutions",
    summary:
      "Enterprise-grade cloud infrastructure on AWS, Azure, or GCP — architecture, migration, security, and cost optimisation.",
    details:
      "From startup deployments to enterprise-scale multi-region architectures on AWS, Azure, or GCP — we handle design, migration, security hardening, and ongoing cost optimisation. Suitable for regulated industries, high-availability systems, and data-intensive workloads.",
  },
  {
    id: "mobile",
    icon: Smartphone,
    title: "Mobile Development",
    summary:
      "iOS and Android apps for startups launching fast and enterprises reaching customers on every device.",
    details:
      "We build iOS and Android apps for startups launching to market, enterprise teams needing field and operations tools, and commerce brands offering mobile-first shopping. Built with React Native and Flutter for native-quality performance across platforms.",
  },
  {
    id: "api",
    icon: Globe,
    title: "API Development",
    summary:
      "Robust, documented APIs that connect your systems, power your commerce stack, and integrate with third-party platforms.",
    details:
      "We design RESTful and GraphQL APIs that serve as the backbone of your digital ecosystem — powering your commerce stack, connecting enterprise systems (ERP, CRM, supply chain), and exposing clean integrations for partners and third-party platforms.",
  },
  {
    id: "security",
    icon: Shield,
    title: "Cybersecurity",
    summary:
      "Penetration testing, vulnerability assessments, and compliance hardening — critical for enterprise and regulated industries.",
    details:
      "Critical for enterprise clients in finance, healthcare, and government — our cybersecurity practice covers penetration testing, vulnerability assessments, security architecture review, compliance gap analysis (ISO 27001, PCI-DSS, GDPR), and incident response planning.",
  },
  {
    id: "mpesa",
    icon: Cpu,
    title: "M-Pesa Integration",
    summary:
      "Seamless M-Pesa payment flows for commerce and SMEs — collections, disbursements, and full reconciliation.",
    details:
      "We implement M-Pesa STK Push, C2B, B2C, and B2B flows tailored to your business model — whether you're an e-commerce platform collecting payments, an SME managing disbursements, or an enterprise running payroll and supplier settlements.",
  },
];
