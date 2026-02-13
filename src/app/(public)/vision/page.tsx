"use client";

import { Target, Building2, Lightbulb, Users, Quote } from "lucide-react";

const Vision = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-br from-[#0f2744] via-[#1a3a5c] to-[#0f2744]">
      {/* Hero Header */}
      <div className="relative overflow-hidden border-b border-white/10 bg-gradient-to-r from-[#1e4976]/50 via-[#244d7a]/50 to-[#1e4976]/50 px-4 py-20 backdrop-blur-sm sm:px-6 md:py-24 lg:px-8">
        {/* Background pattern */}
        <div 
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '32px 32px'
          }}
        />
        
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#f39c12]/30 bg-[#f39c12]/10 px-4 py-1.5 backdrop-blur-sm">
            <Target className="h-4 w-4 text-[#f39c12]" />
            <span className="text-sm font-bold text-[#f39c12]">Our Vision</span>
          </div>
          
          <h1 className="mb-4 bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-4xl font-black leading-tight text-transparent md:text-5xl lg:text-6xl">
            JAI को भिजन
          </h1>
          
          <p className="mx-auto max-w-2xl text-lg text-blue-100/80 md:text-xl">
            तथ्यमा आधारित शासन, संस्थागत सुदृढीकरण
          </p>
        </div>
      </div>

      {/* Main Content */}
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        
        {/* Vision Points */}
        <div className="space-y-8">
          
          {/* Point 1 - No Experimentation */}
          <section className="group overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/10 to-white/5 p-6 shadow-2xl backdrop-blur-md transition-all duration-300 hover:border-[#f39c12]/40 hover:shadow-orange-500/10 sm:p-8 md:p-10">
            <div className="mb-6 flex items-start gap-4">
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-red-600 shadow-lg transition-transform duration-300 group-hover:scale-110">
                <Users className="h-7 w-7 text-white" strokeWidth={2.5} />
              </div>
              <div className="flex-1">
                <h2 className="mb-3 text-xl font-black text-white md:text-2xl">
                  जनता परीक्षणको विषय होइन
                </h2>
                <p className="text-base leading-relaxed text-blue-100/90 md:text-lg">
                  राज्य प्रयोगशाला होइन। जनताको जीवन परीक्षणको विषय होइन।
                  हरेक नीतिगत निर्णयको नतिजा वास्तविक मानिसहरूले भोग्छन् —
                  <span className="font-semibold text-[#f39c12]"> त्यसैले नीति बनाउँदा तथ्य र क्षमताको हिसाब अनिवार्य छ</span>।
                </p>
              </div>
            </div>

            {/* Highlight box */}
            <div className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 backdrop-blur-sm">
              <p className="text-center text-sm font-semibold text-white">
                💡 नीतिगत निर्णयको प्रभाव वास्तविक छ, परीक्षण होइन
              </p>
            </div>
          </section>

          {/* Point 2 - Strong Institutions */}
          <section className="group overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/10 to-white/5 p-6 shadow-2xl backdrop-blur-md transition-all duration-300 hover:border-[#f39c12]/40 hover:shadow-orange-500/10 sm:p-8 md:p-10">
            <div className="mb-6 flex items-start gap-4">
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg transition-transform duration-300 group-hover:scale-110">
                <Building2 className="h-7 w-7 text-white" strokeWidth={2.5} />
              </div>
              <div className="flex-1">
                <h2 className="mb-3 text-xl font-black text-white md:text-2xl">
                  संस्थागत निरन्तरता
                </h2>
                <p className="text-base leading-relaxed text-blue-100/90 md:text-lg">
                  संस्था बलियो हुनुपर्छ। व्यक्ति आउँछन्, जान्छन् —
                  <span className="font-semibold text-[#f39c12]"> तर संस्थाले निरन्तरता दिन्छ</span>।
                  कमजोर संस्थाले न नीति बनाउन सक्छ, न कार्यान्वयन गर्न सक्छ।
                </p>
              </div>
            </div>

            {/* Visual representation */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-white/20 bg-white/5 p-4 backdrop-blur-sm transition-all duration-300 hover:border-[#f39c12]/40 hover:bg-white/10">
                <div className="mb-2 flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-red-500"></div>
                  <span className="text-sm font-bold text-red-300">व्यक्तिमा निर्भर</span>
                </div>
                <p className="text-xs text-blue-200/70">अस्थिर, अविश्वसनीय</p>
              </div>
              <div className="rounded-xl border border-green-500/30 bg-green-500/10 p-4 backdrop-blur-sm transition-all duration-300 hover:border-green-500/50 hover:bg-green-500/20">
                <div className="mb-2 flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500"></div>
                  <span className="text-sm font-bold text-green-300">संस्थामा आधारित</span>
                </div>
                <p className="text-xs text-blue-200/70">दिगो, विश्वसनीय</p>
              </div>
            </div>
          </section>

          {/* Point 3 - Capacity-Based Policy */}
          <section className="group overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/10 to-white/5 p-6 shadow-2xl backdrop-blur-md transition-all duration-300 hover:border-[#f39c12]/40 hover:shadow-orange-500/10 sm:p-8 md:p-10">
            <div className="mb-6 flex items-start gap-4">
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-green-600 shadow-lg transition-transform duration-300 group-hover:scale-110">
                <Lightbulb className="h-7 w-7 text-white" strokeWidth={2.5} />
              </div>
              <div className="flex-1">
                <h2 className="mb-3 text-xl font-black text-white md:text-2xl">
                  क्षमतामा आधारित नीति
                </h2>
                <p className="text-base leading-relaxed text-blue-100/90 md:text-lg">
                  नीति बनाउँदा क्षमता गन्नुपर्छ।
                  <span className="font-semibold text-[#f39c12]"> कति लाग्छ? कसले गर्छ? कहिलेसम्म हुन्छ?</span>
                  यी प्रश्नहरूको जवाफ बिना कुनै पनि योजना अधुरो छ।
                </p>
              </div>
            </div>

            {/* Key Questions */}
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-[#f39c12]/30 bg-[#f39c12]/10 p-4 text-center backdrop-blur-sm transition-all duration-300 hover:border-[#f39c12]/50 hover:bg-[#f39c12]/20">
                <p className="text-2xl font-black text-[#f39c12]">₨</p>
                <p className="mt-1 text-sm font-bold text-white">कति लाग्छ?</p>
              </div>
              <div className="rounded-xl border border-[#f39c12]/30 bg-[#f39c12]/10 p-4 text-center backdrop-blur-sm transition-all duration-300 hover:border-[#f39c12]/50 hover:bg-[#f39c12]/20">
                <p className="text-2xl font-black text-[#f39c12]">👥</p>
                <p className="mt-1 text-sm font-bold text-white">कसले गर्छ?</p>
              </div>
              <div className="rounded-xl border border-[#f39c12]/30 bg-[#f39c12]/10 p-4 text-center backdrop-blur-sm transition-all duration-300 hover:border-[#f39c12]/50 hover:bg-[#f39c12]/20">
                <p className="text-2xl font-black text-[#f39c12]">⏱️</p>
                <p className="mt-1 text-sm font-bold text-white">कहिलेसम्म?</p>
              </div>
            </div>
          </section>

          {/* Point 4 - Facts Not Slogans */}
          <section className="group overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/10 to-white/5 p-6 shadow-2xl backdrop-blur-md transition-all duration-300 hover:border-[#f39c12]/40 hover:shadow-orange-500/10 sm:p-8 md:p-10">
            <div className="mb-6 flex items-start gap-4">
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 shadow-lg transition-transform duration-300 group-hover:scale-110">
                <Target className="h-7 w-7 text-white" strokeWidth={2.5} />
              </div>
              <div className="flex-1">
                <h2 className="mb-3 text-xl font-black text-white md:text-2xl">
                  तथ्य, नारा होइन
                </h2>
                <p className="text-base leading-relaxed text-blue-100/90 md:text-lg">
                  जनतालाई तथ्य चाहिन्छ, नारा होइन।
                  <span className="font-semibold text-[#f39c12]"> सूचित नागरिकले मात्र सही निर्णय गर्न सक्छ</span>।
                  JAI ले यही तथ्य प्रदान गर्ने लक्ष्य राख्छ।
                </p>
              </div>
            </div>

            {/* Comparison */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-white/20 bg-white/5 p-4 backdrop-blur-sm">
                <div className="mb-2 flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-red-500"></div>
                  <span className="text-sm font-bold text-red-300">नारा</span>
                </div>
                <p className="text-xs text-blue-200/70">भावनामा आधारित, अस्पष्ट</p>
              </div>
              <div className="rounded-xl border border-green-500/30 bg-green-500/10 p-4 backdrop-blur-sm">
                <div className="mb-2 flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500"></div>
                  <span className="text-sm font-bold text-green-300">तथ्य</span>
                </div>
                <p className="text-xs text-blue-200/70">डाटामा आधारित, स्पष्ट</p>
              </div>
            </div>
          </section>
        </div>

        {/* Closing Statement */}
        <div className="mt-16 overflow-hidden rounded-2xl border-2 border-[#f39c12]/40 bg-gradient-to-br from-[#e67e22]/20 to-[#f39c12]/10 p-8 shadow-2xl backdrop-blur-md md:p-12">
          <div className="mb-6 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#f39c12] to-[#e67e22] shadow-lg">
              <Quote className="h-8 w-8 text-white" strokeWidth={2.5} />
            </div>
          </div>

          <blockquote className="space-y-4 text-center">
            <p className="text-2xl font-black italic leading-tight text-white md:text-3xl lg:text-4xl">
              "This is not a manifesto."
            </p>
            <p className="text-2xl font-black italic leading-tight text-white md:text-3xl lg:text-4xl">
              "This is a <span className="bg-gradient-to-r from-[#f39c12] to-[#f8b739] bg-clip-text text-transparent">benchmark</span>."
            </p>
          </blockquote>

          <div className="mt-8 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>

          <p className="mt-6 text-center text-sm font-semibold text-blue-100/80 md:text-base">
            वाचा होइन, मापदण्ड। नीति होइन, मूल्याङ्कन।
          </p>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col items-center gap-4 rounded-2xl border border-white/20 bg-gradient-to-br from-white/10 to-white/5 p-8 backdrop-blur-md">
            <p className="text-xl font-bold text-white md:text-2xl">
              यो भिजनमा सामेल हुनुहोस्
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button className="group rounded-lg border-2 border-white/20 bg-white/5 px-6 py-3 font-bold text-white transition-all duration-300 hover:border-[#f39c12]/50 hover:bg-white/10 hover:shadow-lg active:scale-95">
                Participate
                <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
              </button>
              <button className="group rounded-lg border-2 border-[#f39c12] bg-gradient-to-r from-[#e67e22] to-[#f39c12] px-6 py-3 font-bold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/40 active:scale-95">
                Ask JAI
                <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};

export default Vision;