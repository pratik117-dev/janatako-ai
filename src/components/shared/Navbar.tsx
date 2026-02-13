"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { Menu, X, ChevronRight } from "lucide-react";

const navItems = [
  { to: "/", label: "गृहपृष्ठ" },
  { to: "/about", label: "JAI को बारेमा" },
  { to: "/vision", label: "भिजन" },
  { to: "/blogs", label: "विश्लेषण" },
  { to: "/contact", label: "सोध्नुहोस्" },
];

const Navbar = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed left-0 right-0 top-0 z-50 w-full transition-all duration-500",
          scrolled
            ? "bg-gradient-to-r from-[#0f2744] via-[#1a3a5c] to-[#0f2744] shadow-xl backdrop-blur-lg"
            : "bg-gradient-to-r from-[#1e4976]/95 via-[#244d7a]/95 to-[#1e4976]/95 backdrop-blur-md"
        )}
      >
        {/* Animated gradient top border */}
        <div className="relative h-1 w-full overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#e67e22] via-[#f39c12] to-[#e67e22] animate-shimmer" 
               style={{
                 backgroundSize: '200% 100%',
               }}
          />
        </div>

        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3 transition-all duration-300 hover:scale-[1.02]"
          >
            {/* Enhanced Logo */}
            <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-white to-blue-50 shadow-lg ring-2 ring-[#f39c12]/30 transition-all duration-300 group-hover:shadow-xl group-hover:ring-[#f39c12]/60 sm:h-12 sm:w-12">
              {/* Rotating background accent */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#e67e22]/20 to-[#f39c12]/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              
              <span className="relative z-10 text-xl font-black text-[#1e4976] sm:text-2xl">?</span>
              
              {/* Pulse effect on hover */}
              <div className="absolute inset-0 rounded-full bg-[#f39c12]/20 opacity-0 transition-opacity duration-300 group-hover:animate-ping group-hover:opacity-100" />
            </div>
            
            <div className="flex flex-col">
              <span className="text-base font-extrabold leading-tight tracking-wide text-white transition-all duration-300 group-hover:text-[#f39c12] sm:text-lg lg:text-xl">
                जनताको <span className="bg-gradient-to-r from-[#f39c12] via-[#f8b739] to-[#f39c12] bg-clip-text text-transparent">AI</span>
              </span>
              <span className="text-[9px] font-semibold uppercase leading-tight tracking-widest text-blue-100/70 transition-colors duration-300 group-hover:text-blue-100/90 sm:text-[10px] lg:text-xs">
                The Citizens' AI Candidate
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1.5 lg:flex">
            {navItems.map((item, index) => {
              const isActive = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  href={item.to}
                  className={cn(
                    "group relative overflow-hidden px-4 py-2.5 text-sm font-bold transition-all duration-300 xl:px-5",
                    "rounded-lg",
                    isActive
                      ? "text-white"
                      : "text-blue-50/90 hover:text-white"
                  )}
                  style={{
                    animationDelay: `${index * 50}ms`
                  }}
                >
                  <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5">
                    {item.label}
                  </span>
                  
                  {/* Animated background for active state */}
                  <div
                    className={cn(
                      "absolute inset-0 rounded-lg transition-all duration-300",
                      isActive
                        ? "bg-gradient-to-r from-[#e67e22] to-[#f39c12] shadow-lg shadow-orange-500/20"
                        : "bg-white/0 group-hover:bg-white/10"
                    )}
                  />
                  
                  {/* Sliding underline effect */}
                  <div
                    className={cn(
                      "absolute bottom-0 left-0 h-0.5 rounded-full bg-gradient-to-r from-[#f39c12] to-[#e67e22] transition-all duration-300",
                      isActive
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    )}
                  />
                  
                  {/* Shine effect on hover */}
                  {!isActive && (
                    <div className="absolute inset-0 -translate-x-full transform bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  )}
                </Link>
              );
            })}

            {/* Enhanced Language Toggle */}
            <div className="ml-3 flex items-center gap-2">
              <div className="h-6 w-px bg-white/20" />
              <button className="group relative overflow-hidden rounded-lg border-2 border-white/25 bg-white/5 px-4 py-2 text-xs font-bold text-white backdrop-blur-sm transition-all duration-300 hover:border-[#f39c12]/50 hover:bg-white/10 hover:shadow-lg hover:shadow-orange-500/10">
                <span className="relative z-10">नेपाली / EN</span>
                <div className="absolute inset-0 -translate-x-full transform bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={cn(
              "relative z-50 rounded-xl p-2.5 transition-all duration-300 lg:hidden",
              "backdrop-blur-sm",
              open 
                ? "bg-gradient-to-br from-[#e67e22] to-[#f39c12] shadow-lg shadow-orange-500/30" 
                : "bg-white/10 hover:bg-white/20 active:scale-95"
            )}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <div className="relative h-6 w-6">
              <Menu
                size={24}
                className={cn(
                  "absolute inset-0 text-white transition-all duration-300",
                  open ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
                )}
              />
              <X
                size={24}
                className={cn(
                  "absolute inset-0 text-white transition-all duration-300",
                  open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
                )}
              />
            </div>
          </button>
        </nav>

        {/* Subtle bottom shadow line */}
        <div className={cn(
          "h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-opacity duration-500",
          scrolled ? "opacity-100" : "opacity-0"
        )} />
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-gradient-to-br from-[#0d1f36]/90 via-[#1a2f4a]/90 to-[#0d1f36]/90 backdrop-blur-md transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Menu Panel */}
      <div
        className={cn(
          "fixed right-0 top-0 z-40 flex h-screen w-full max-w-sm transform flex-col shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden",
          "bg-gradient-to-br from-[#1a3a5c] via-[#1e4570] to-[#1a3a5c]",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Animated top accent */}
        <div className="relative h-1 w-full overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#e67e22] via-[#f39c12] to-[#e67e22] animate-shimmer" 
               style={{
                 backgroundSize: '200% 100%',
               }}
          />
        </div>

        {/* Mobile Header */}
        <div className="border-b border-white/10 bg-gradient-to-r from-[#1a3a5c]/80 to-[#1e4570]/80 px-6 py-5 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-white to-blue-50 shadow-lg ring-2 ring-[#f39c12]/40">
              <span className="text-lg font-black text-[#1e4976]">?</span>
            </div>
            <div className="flex flex-col">
              <span className="text-base font-extrabold text-white">
                जनताको <span className="bg-gradient-to-r from-[#f39c12] to-[#f8b739] bg-clip-text text-transparent">AI</span>
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-blue-200/70">
                The Citizens' AI
              </span>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-6">
          <ul className="flex flex-col gap-2">
            {navItems.map((item, index) => {
              const isActive = pathname === item.to;
              return (
                <li
                  key={item.to}
                  style={{
                    animation: open
                      ? `slideInRight 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.08}s both`
                      : "none",
                  }}
                >
                  <Link
                    href={item.to}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "group relative flex items-center gap-3 overflow-hidden rounded-xl px-5 py-4 text-base font-bold transition-all duration-300",
                      "active:scale-[0.97]",
                      isActive
                        ? "bg-gradient-to-r from-[#e67e22] to-[#f39c12] text-white shadow-xl shadow-orange-500/20"
                        : "bg-white/5 text-blue-100 hover:bg-white/10 hover:text-white hover:shadow-lg"
                    )}
                  >
                    {/* Active indicator bar */}
                    {isActive && (
                      <div className="absolute left-0 top-1/2 h-10 w-1.5 -translate-y-1/2 rounded-r-full bg-white/80 shadow-lg" />
                    )}
                    
                    <span className={cn("relative z-10 transition-transform duration-300", isActive ? "ml-2" : "ml-4 group-hover:ml-2")}>
                      {item.label}
                    </span>

                    {/* Arrow indicator */}
                    <ChevronRight
                      size={20}
                      strokeWidth={3}
                      className={cn(
                        "ml-auto transition-all duration-300",
                        isActive 
                          ? "translate-x-0 opacity-100" 
                          : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      )}
                    />

                    {/* Shine effect */}
                    {!isActive && (
                      <div className="absolute inset-0 -translate-x-full transform bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Language Toggle Mobile */}
          <div className="mt-8 px-2">
            <button className="group relative w-full overflow-hidden rounded-xl border-2 border-white/20 bg-white/5 px-4 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:border-[#f39c12]/50 hover:bg-white/10 hover:shadow-lg active:scale-[0.98]">
              <span className="relative z-10">नेपाली / EN</span>
              <div className="absolute inset-0 -translate-x-full transform bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
            </button>
          </div>
        </nav>

        {/* Mobile Menu Footer */}
        <div className="border-t border-white/10 bg-gradient-to-r from-[#0f2540]/90 to-[#152d47]/90 px-6 py-6 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-2">
            <p className="text-sm font-bold text-blue-100">
              Powered by <span className="bg-gradient-to-r from-[#f39c12] to-[#f8b739] bg-clip-text text-transparent">जनताको AI</span>
            </p>
            <p className="text-xs font-medium text-blue-300/60">
              Accountability through Technology
            </p>
          </div>
        </div>
      </div>

      {/* Keyframe Animations */}
      <style jsx global>{`
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }

        .animate-shimmer {
          animation: shimmer 3s linear infinite;
        }
      `}</style>
    </>
  );
};

export default Navbar;