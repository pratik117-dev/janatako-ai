"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Play, ChevronRight } from "lucide-react";
import { useState } from "react";

const HomePage = () => {
  const [videoPlaying, setVideoPlaying] = useState(true);

  return (
    <div className="flex min-h-screen w-screen flex-col overflow-x-hidden bg-gradient-to-br from-[#0f2744] via-[#1a3a5c] to-[#0f2744] text-white">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] overflow-hidden px-4 py-16 sm:px-6 md:py-20 lg:px-8"> 

        {/* Background decorative elements */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-0 top-0 h-[600px] w-[600px] rounded-full bg-[#1e4976]/30 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[#244d7a]/20 blur-3xl" />
          
          {/* Subtle grid pattern */}
          <div 
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px'
            }}
          />
        </div>

        <div className="relative mt-10 mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between lg:gap-16">
            {/* Left Content */}
            <div className="flex-1 space-y-8 text-center lg:text-left">
              {/* Main Heading */}
              <div className="space-y-4">
                <h1 className="text-4xl font-black leading-[1.1] tracking-tight md:text-5xl lg:text-6xl xl:text-7xl">
                  नागरिकको AI उम्मेदवार
                </h1>
                
                <div className="space-y-2">
                  <p className="text-2xl font-bold md:text-3xl lg:text-4xl">
                    म भोट माग्दिन।
                  </p>
                 <p className="text-3xl font-black md:text-4xl lg:text-5xl">
                  <span className="bg-gradient-to-r from-[#f39c12] to-[#e67e22] bg-clip-text text-transparent py-[2px] inline-block">
                    म हिसाब चाहन्छु।
                  </span>
                </p>

                </div>
              </div>

              {/* Subtitle */}
              <p className="mx-auto max-w-2xl text-base leading-relaxed text-blue-100 md:text-lg lg:mx-0">
                चुनावको समयमा तथ्य र जवाफदेहितामा केन्द्रित गरौं।
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center lg:justify-start">
                <Button 
                  size="lg" 
                  className="group h-14 bg-gradient-to-r from-[#e67e22] to-[#f39c12] px-8 text-base font-bold text-white shadow-lg shadow-orange-600/50 transition-all hover:from-[#f39c12] hover:to-[#e67e22] hover:shadow-xl hover:shadow-orange-600/60"
                >
                  चुनाव बेन्चमार्क हेर्नुहोस्
                  <ChevronRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
                
                <Button 
                  size="lg" 
                  variant="outline"
                  className="group h-14 border-2 border-white/30 bg-white/10 px-8 text-base font-bold text-white backdrop-blur-sm transition-all hover:border-white/50 hover:bg-white/20"
                >
                  दावी पेश गर्नुहोस्
                  <ChevronRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>

              {/* Metadata */}
              <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-blue-200 lg:justify-start">
                <span className="font-semibold">Election 2082</span>
                <span className="text-blue-400">|</span>
                <span className="font-semibold">Public Accountability AI</span>
              </div>
            </div>

            {/* Right Content - Featured Question Card */}
            <div className="mt-12 flex-1 lg:mt-0">
              <div className="mx-auto max-w-xl space-y-6">
                {/* Today's Question Card */}
                <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/10 to-white/5 p-6 shadow-2xl backdrop-blur-md md:p-8">
                  <div className="mb-6">
                    <div className="mb-2 inline-block rounded-lg border border-[#f39c12]/30 bg-gradient-to-r from-[#e67e22]/20 to-[#f39c12]/20 px-4 py-1.5 backdrop-blur-sm">
                      <span className="bg-gradient-to-r from-[#f39c12] to-[#f8b739] bg-clip-text text-sm font-bold text-transparent">आजको प्रश्न</span>
                    </div>
                    <h3 className="mt-4 text-xl font-bold leading-tight md:text-2xl">
                      यो योजना पूरा गर्नको लागि कुल लागत कति हो?
                    </h3>
                  </div>

                  {/* Video Preview */}
                  <div
                    className="group relative aspect-video cursor-pointer overflow-hidden rounded-xl border border-white/20 bg-gradient-to-br from-[#1a3a5c]/50 to-[#0f2744]/50 shadow-lg transition-all hover:border-white/40 hover:shadow-2xl"
                    onClick={() => setVideoPlaying(true)}
                    role="button"
                    tabIndex={0}
                    aria-label="Play today's question video"
                  >
                    {videoPlaying ? (
                  <video
                      src="/videos/video.mp4" 
                      controls
                      autoPlay
                      loop
                      className="h-full w-full object-cover"
                        />
                      ) : (
                      <>
                        {/* Video thumbnail with icons */}
                        <div className="absolute inset-0 flex items-center justify-center gap-4 sm:gap-8">
                          <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-white/40 bg-white/10 backdrop-blur-sm sm:h-16 sm:w-16">
                            <span className="text-2xl sm:text-3xl">?</span>
                          </div>
                          
                          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-[#e67e22] to-[#f39c12] shadow-lg shadow-orange-600/50 transition-transform group-hover:scale-110 sm:h-20 sm:w-20">
                            <Play size={32} className="ml-1 text-white" fill="white" />
                          </div>
                          
                          <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-white/40 bg-white/10 backdrop-blur-sm sm:h-16 sm:w-16">
                            <div className="space-y-1">
                              {[...Array(4)].map((_, i) => (
                                <div 
                                  key={i} 
                                  className="h-1 rounded-full bg-gradient-to-r from-[#f39c12] to-[#e67e22]"
                                  style={{ width: `${20 - i * 3}px` }}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                        
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0f2744]/80 via-transparent to-[#0f2744]/20" />
                      </>
                    )}
                  </div>

                  <Button 
                    size="lg"
                    className="mt-6 w-full bg-gradient-to-r from-[#1e4976] to-[#244d7a] font-bold text-white shadow-md transition-all hover:from-[#244d7a] hover:to-[#1e4976] hover:shadow-lg"
                    onClick={() => setVideoPlaying(true)}
                  >
                    <Play size={18} className="mr-2" />
                    अहिले हेर्नुहोस्
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom scroll indicator */}
        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 animate-bounce md:block">
          <div className="flex h-12 w-8 items-start justify-center rounded-full border-2 border-white/30 p-2">
            <div className="h-2 w-1 rounded-full bg-white/60" />
          </div>
        </div>
      </section>

      {/* Featured Audit Section */}
      <section className="border-t border-white/10 bg-gradient-to-b from-[#1a3a5c]/50 to-[#0f2744]/30 px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center lg:text-left">
            <h2 className="text-3xl font-black md:text-4xl">Featured Audit</h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/10 to-white/5 shadow-2xl backdrop-blur-md">
            <div className="flex flex-col lg:flex-row">
              {/* Content */}
              <div className="flex-1 p-6 sm:p-8 md:p-12">
                <h3 className="mb-4 text-2xl font-bold md:text-3xl">
                  के नि:शुल्क स्वास्थ्य सेवा साँच्चै सम्भव छ?
                </h3>
                
                <div className="mb-8 flex flex-wrap items-center gap-3">
                  <span className="text-sm font-semibold uppercase tracking-wider text-blue-200">
                    कुल लागत:
                  </span>
                  <span className="rounded-lg border border-red-500/30 bg-red-500/20 px-4 py-1.5 text-sm font-bold text-red-300">
                    उच्च अनुमानित रकम
                  </span>
                </div>

                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-[#1e4976] to-[#244d7a] font-bold text-white shadow-md transition-all hover:from-[#244d7a] hover:to-[#1e4976] hover:shadow-lg"
                  asChild
                >
                  <Link href="/audits">
                    पूर्ण विश्लेषण हेर्नुहोस्
                    <ChevronRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>

              {/* Illustration */}
              <div className="flex flex-1 items-center justify-center bg-gradient-to-br from-[#1e4976]/30 to-[#1a3a5c]/30 p-8">
  <div className="grid grid-cols-4 gap-3 sm:gap-4">
    {[...Array(12)].map((_, i) => (
      <div
        key={i}
        className="h-12 w-12 sm:h-16 sm:w-16 rounded-full overflow-hidden bg-white/10 animate-pulse"
        style={{
          animationDelay: `${i * 0.1}s`,
        }}
      >
        <img
          src={`https://picsum.photos/seed/${i}/200`}
          alt={`Circle ${i}`}
          className="h-full w-full object-cover"
        />
      </div>
    ))}
  </div>
</div>

            </div>
          </div>

          {/* 7-Point Logic */}
          <div className="mt-16">
            <h3 className="mb-8 text-center text-2xl font-black md:text-3xl">
              7-POINT LOGIC
            </h3>
            
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                'CLAIM', 'LAW', 'COST', 'REVENUE', 
                'ADMIN CAPACITY', 'TIMELINE', 'RISK'
              ].map((item, index) => (
                <div 
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-white/20 bg-white/5 p-4 backdrop-blur-sm transition-all hover:border-[#f39c12]/40 hover:bg-white/10"
                  style={{
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-green-500/30 bg-green-500/20">
                    <svg className="h-5 w-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm font-bold sm:text-base">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-[#f39c12] bg-[#f39c12]/10 font-bold text-[#f39c12] backdrop-blur-sm transition-all hover:border-[#e67e22] hover:bg-[#f39c12]/20"
              >
                यो कसरी काम गर्छ?
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;