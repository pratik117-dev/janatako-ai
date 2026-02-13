"use client";

import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  const quickLinks = [
    { name: "Claim Lab", href: "/verification" },
    { name: "Participate", href: "/participate" },
    { name: "Ask JAI", href: "/ask", arrow: true },
    { name: "Transparency", href: "/transparency" },
  ];

  return (
    <footer className="relative w-screen overflow-hidden border-t right-0 left-0 border-blue-900/20 bg-gradient-to-br from-[#1a3a5c] via-[#1e4570] to-[#1a3a5c]">
      {/* Decorative top border */}
      <div className="absoluteinset-x-0 top-0 h-1 bg-gradient-to-r from-[#e67e22] via-[#f39c12] to-[#e67e22]" />

      {/* Background pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }} />
      </div>

      {/* Quick Navigation Buttons */}
      <div className="relative border-b border-white/10 bg-gradient-to-r from-[#1e4976]/50 via-[#244d7a]/50 to-[#1e4976]/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-10 sm:px-6 lg:px-8">
          <div className="mb-4 text-center">
            <h3 className="text-sm font-bold uppercase tracking-widest text-blue-200/80">
              Quick Actions
            </h3>
          </div>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {quickLinks.map((link, index) => (
              <Link 
                key={link.name} 
                href={link.href}
                style={{
                  animationDelay: `${index * 100}ms`
                }}
                className="animate-fadeInUp"
              >
                <button className="group relative min-w-[140px] overflow-hidden rounded-lg border-2 border-white/20 bg-white/5 px-6 py-3 font-bold text-white backdrop-blur-sm transition-all duration-300 hover:border-[#f39c12]/50 hover:bg-white/10 hover:shadow-lg hover:shadow-orange-500/20 active:scale-95 sm:min-w-[160px]">
                  <span className="relative z-10 flex items-center justify-center gap-2 text-sm">
                    {link.name}
                    {link.arrow && (
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    )}
                  </span>
                  {/* Shine effect */}
                  <div className="absolute inset-0 -translate-x-full transform bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  {/* Hover gradient background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#e67e22]/0 to-[#f39c12]/0 opacity-0 transition-opacity duration-300 group-hover:from-[#e67e22]/20 group-hover:to-[#f39c12]/20 group-hover:opacity-100" />
                </button>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Section */}
          <div className="space-y-4 lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-white to-blue-50 shadow-lg ring-2 ring-[#f39c12]/40">
                <span className="text-xl font-black text-[#1e4976]">?</span>
              </div>
              <div>
                <h3 className="text-lg font-black leading-tight text-white">
                  जनताको <span className="bg-gradient-to-r from-[#f39c12] to-[#f8b739] bg-clip-text text-transparent">AI</span>
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-200/70">
                  JANATAKO AI
                </p>
              </div>
            </div>
            <p className="text-sm italic leading-relaxed text-blue-100/80">
              &quot;I don&apos;t watch power, I watch structure. I don&apos;t ask for votes, I ask for accountability.&quot;
            </p>
            
            {/* Contact Info */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2 text-xs text-blue-200/70">
                <Mail className="h-3.5 w-3.5" />
                <span>contact@janatakoai.np</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-blue-200/70">
                <MapPin className="h-3.5 w-3.5" />
                <span>Kathmandu, Nepal</span>
              </div>
            </div>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Resources</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link 
                  href="/archives" 
                  className="group flex items-center gap-2 text-blue-100/80 transition-all duration-200 hover:translate-x-1 hover:text-[#f39c12]"
                >
                  <span className="h-px w-0 bg-[#f39c12] transition-all duration-200 group-hover:w-4" />
                  Archives
                </Link>
              </li>
              <li>
                <Link 
                  href="/transparency" 
                  className="group flex items-center gap-2 text-blue-100/80 transition-all duration-200 hover:translate-x-1 hover:text-[#f39c12]"
                >
                  <span className="h-px w-0 bg-[#f39c12] transition-all duration-200 group-hover:w-4" />
                  Transparency Disclosure
                </Link>
              </li>
              <li>
                <Link 
                  href="/data-sources" 
                  className="group flex items-center gap-2 text-blue-100/80 transition-all duration-200 hover:translate-x-1 hover:text-[#f39c12]"
                >
                  <span className="h-px w-0 bg-[#f39c12] transition-all duration-200 group-hover:w-4" />
                  Data Sources
                </Link>
              </li>
              <li>
                <Link 
                  href="/methodology" 
                  className="group flex items-center gap-2 text-blue-100/80 transition-all duration-200 hover:translate-x-1 hover:text-[#f39c12]"
                >
                  <span className="h-px w-0 bg-[#f39c12] transition-all duration-200 group-hover:w-4" />
                  Methodology
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Platform</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link 
                  href="/verification" 
                  className="group flex items-center gap-2 text-blue-100/80 transition-all duration-200 hover:translate-x-1 hover:text-[#f39c12]"
                >
                  <span className="h-px w-0 bg-[#f39c12] transition-all duration-200 group-hover:w-4" />
                  Claim Lab
                </Link>
              </li>
              <li>
                <Link 
                  href="/benchmark" 
                  className="group flex items-center gap-2 text-blue-100/80 transition-all duration-200 hover:translate-x-1 hover:text-[#f39c12]"
                >
                  <span className="h-px w-0 bg-[#f39c12] transition-all duration-200 group-hover:w-4" />
                  Election Benchmark
                </Link>
              </li>
              <li>
                <Link 
                  href="/ledger" 
                  className="group flex items-center gap-2 text-blue-100/80 transition-all duration-200 hover:translate-x-1 hover:text-[#f39c12]"
                >
                  <span className="h-px w-0 bg-[#f39c12] transition-all duration-200 group-hover:w-4" />
                  The Ledger
                </Link>
              </li>
              <li>
                <Link 
                  href="/ask" 
                  className="group flex items-center gap-2 text-blue-100/80 transition-all duration-200 hover:translate-x-1 hover:text-[#f39c12]"
                >
                  <span className="h-px w-0 bg-[#f39c12] transition-all duration-200 group-hover:w-4" />
                  Ask JAI
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Connect */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Legal</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link 
                  href="/privacy" 
                  className="group flex items-center gap-2 text-blue-100/80 transition-all duration-200 hover:translate-x-1 hover:text-[#f39c12]"
                >
                  <span className="h-px w-0 bg-[#f39c12] transition-all duration-200 group-hover:w-4" />
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link 
                  href="/terms" 
                  className="group flex items-center gap-2 text-blue-100/80 transition-all duration-200 hover:translate-x-1 hover:text-[#f39c12]"
                >
                  <span className="h-px w-0 bg-[#f39c12] transition-all duration-200 group-hover:w-4" />
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link 
                  href="/accessibility" 
                  className="group flex items-center gap-2 text-blue-100/80 transition-all duration-200 hover:translate-x-1 hover:text-[#f39c12]"
                >
                  <span className="h-px w-0 bg-[#f39c12] transition-all duration-200 group-hover:w-4" />
                  Accessibility
                </Link>
              </li>
            </ul>

            {/* Social Links */}
            <div className="pt-4">
              <h5 className="mb-3 text-xs font-bold uppercase tracking-wider text-white">Connect</h5>
              <div className="flex gap-3">
                {['Twitter', 'Facebook', 'LinkedIn'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/5 text-blue-100/80 backdrop-blur-sm transition-all duration-300 hover:border-[#f39c12]/50 hover:bg-[#f39c12]/20 hover:text-white hover:shadow-lg hover:shadow-orange-500/20"
                    aria-label={social}
                  >
                    <span className="text-xs font-bold">{social[0]}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="text-xs text-blue-200/70">
              &copy; 2026 <span className="font-semibold text-white">JANATAKO AI</span> - The Citizens&apos; AI Candidate. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-xs text-blue-200/70">
              <span className="flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#f39c12] opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#f39c12]"></span>
                </span>
                Platform Active
              </span>
              <span className="hidden sm:inline">•</span>
              <span>Built with accountability</span>
            </div>
          </div>
        </div>
      </div>

      {/* Additional CSS for fade-in animation */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </footer>
  );
}