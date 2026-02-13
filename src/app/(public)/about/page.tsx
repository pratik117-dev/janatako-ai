"use client";

import { CheckCircle2, XCircle, Shield, TrendingUp, Clock, AlertTriangle } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen mt-6 bg-gradient-to-br from-[#0f2744] via-[#1a3a5c] to-[#0f2744]">
      {/* Hero Header */}
      <div className="relative overflow-hidden border-b border-white/10 bg-gradient-to-r from-[#1e4976]/50 via-[#244d7a]/50 to-[#1e4976]/50 py-16 backdrop-blur-sm md:py-20">
        {/* Background pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '32px 32px'
          }}
        />
        
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#f39c12]/30 bg-[#f39c12]/10 px-4 py-1.5 backdrop-blur-sm">
            <Shield className="h-4 w-4 text-[#f39c12]" />
            <span className="text-sm font-bold text-[#f39c12]">Public Accountability AI</span>
          </div>
          
          <h1 className="mb-4 bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-4xl font-black text-transparent md:text-5xl lg:text-6xl">
            JAI को बारेमा
          </h1>
          
          <p className="mx-auto max-w-2xl text-lg text-blue-100/80 md:text-xl">
            तथ्यमा आधारित, पारदर्शी, जवाफदेही
          </p>
        </div>
      </div>

      {/* Main Content */}
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        
        {/* Section 1 - What is JAI */}
        <section className="mb-16 overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/10 to-white/5 p-8 shadow-2xl backdrop-blur-md md:p-10">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#f39c12] to-[#e67e22] shadow-lg">
              <span className="text-2xl font-black text-white">?</span>
            </div>
            <h2 className="text-2xl font-black text-white md:text-3xl">JAI के हो</h2>
          </div>
          
          <div className="space-y-4 text-base leading-relaxed text-blue-100/90 md:text-lg">
            <p>
              <span className="font-bold text-white">JAI</span> एक काल्पनिक सार्वजनिक–जवाफदेही AI चरित्र हो।
              यो नेपालको निर्वाचन २०८२ मा केन्द्रित छ।
            </p>
            <p>
              JAI ले सार्वजनिक दाबी र वाचाहरूको तथ्यपरक विश्लेषण गर्छ —
              <span className="font-semibold text-[#f39c12]"> भावनाको होइन, तथ्यको आधारमा</span>।
            </p>
          </div>

          {/* Visual divider */}
          <div className="my-8 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          {/* Stats or badges */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-white/20 bg-white/5 p-4 text-center backdrop-blur-sm">
              <p className="text-3xl font-black text-[#f39c12]">100%</p>
              <p className="mt-1 text-sm font-semibold text-blue-200">तथ्यमा आधारित</p>
            </div>
            <div className="rounded-xl border border-white/20 bg-white/5 p-4 text-center backdrop-blur-sm">
              <p className="text-3xl font-black text-[#f39c12]">7</p>
              <p className="mt-1 text-sm font-semibold text-blue-200">विश्लेषण बिन्दु</p>
            </div>
            <div className="rounded-xl border border-white/20 bg-white/5 p-4 text-center backdrop-blur-sm">
              <p className="text-3xl font-black text-[#f39c12]">0</p>
              <p className="mt-1 text-sm font-semibold text-blue-200">राजनीतिक पूर्वाग्रह</p>
            </div>
          </div>
        </section>

        {/* Section 2 - What JAI is NOT (Highlighted) */}
        <section className="mb-16 overflow-hidden rounded-2xl border-2 border-[#f39c12]/40 bg-gradient-to-br from-[#e67e22]/20 to-[#f39c12]/10 p-8 shadow-2xl backdrop-blur-md md:p-10">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-red-600 shadow-lg">
              <XCircle className="h-7 w-7 text-white" strokeWidth={2.5} />
            </div>
            <h2 className="text-2xl font-black text-white md:text-3xl">JAI के होइन</h2>
          </div>
          
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: "👤", text: "उम्मेदवार होइन" },
              { icon: "🏛️", text: "पार्टी होइन" },
              { icon: "📢", text: "प्रचारक होइन" },
              { icon: "🔮", text: "भविष्यवाणी गर्ने होइन" },
            ].map((item, index) => (
              <div 
                key={index}
                className="group flex items-center gap-4 rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm transition-all duration-300 hover:border-[#f39c12]/50 hover:bg-white/20"
              >
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-red-500/20 text-2xl">
                  {item.icon}
                </div>
                <span className="text-base font-bold text-white md:text-lg">{item.text}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-[#f39c12]/30 bg-[#f39c12]/10 p-4 backdrop-blur-sm">
            <p className="text-center text-sm font-semibold text-white">
              💡 JAI एक उपकरण हो, राजनीतिक खेलाडी होइन
            </p>
          </div>
        </section>

        {/* Section 3 - Why JAI is needed */}
        <section className="mb-16 overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/10 to-white/5 p-8 shadow-2xl backdrop-blur-md md:p-10">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg">
              <TrendingUp className="h-7 w-7 text-white" strokeWidth={2.5} />
            </div>
            <h2 className="text-2xl font-black text-white md:text-3xl">JAI किन आवश्यक छ</h2>
          </div>
          
          <div className="space-y-6">
            <div className="rounded-xl border border-white/20 bg-white/5 p-6 backdrop-blur-sm">
              <p className="text-lg font-bold text-white md:text-xl">
                भावनाले देश चल्दैन। नियत मात्र पर्याप्त हुँदैन।
              </p>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-blue-100/90 md:text-lg">
              <p>
                हरेक नीतिको एउटा मूल्य हुन्छ —
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-[#f39c12]/30 bg-[#f39c12]/10 p-4 text-center backdrop-blur-sm">
                  <p className="text-2xl font-black text-[#f39c12]">₨</p>
                  <p className="mt-1 text-sm font-bold text-white">लागत</p>
                </div>
                <div className="rounded-lg border border-[#f39c12]/30 bg-[#f39c12]/10 p-4 text-center backdrop-blur-sm">
                  <p className="text-2xl font-black text-[#f39c12]">⏱️</p>
                  <p className="mt-1 text-sm font-bold text-white">समय</p>
                </div>
                <div className="rounded-lg border border-[#f39c12]/30 bg-[#f39c12]/10 p-4 text-center backdrop-blur-sm">
                  <p className="text-2xl font-black text-[#f39c12]">⚙️</p>
                  <p className="mt-1 text-sm font-bold text-white">क्षमता</p>
                </div>
              </div>
              <p className="rounded-xl border border-white/20 bg-white/5 p-4 text-center font-semibold text-white backdrop-blur-sm">
                यो हिसाब नगरी बनाइएको कुनै पनि वाचा अधुरो छ।
              </p>
            </div>
          </div>
        </section>

        {/* Section 4 - How JAI works */}
        <section className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/10 to-white/5 p-8 shadow-2xl backdrop-blur-md md:p-10">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-green-600 shadow-lg">
              <CheckCircle2 className="h-7 w-7 text-white" strokeWidth={2.5} />
            </div>
            <h2 className="text-2xl font-black text-white md:text-3xl">JAI कसरी काम गर्छ</h2>
          </div>
          
          <p className="mb-8 text-base leading-relaxed text-blue-100/90 md:text-lg">
            JAI ले सार्वजनिक दाबीहरूको विश्लेषण गर्छ — चार मुख्य आयाममा:
          </p>
          
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { 
                title: "Feasibility", 
                desc: "के यो सम्भव छ?", 
                icon: Shield,
                color: "from-blue-500 to-blue-600"
              },
              { 
                title: "Cost", 
                desc: "यसको लागत कति हो?", 
                icon: TrendingUp,
                color: "from-green-500 to-green-600"
              },
              { 
                title: "Timeline", 
                desc: "कति समय लाग्छ?", 
                icon: Clock,
                color: "from-orange-500 to-orange-600"
              },
              { 
                title: "Risk", 
                desc: "जोखिम के-के छन्?", 
                icon: AlertTriangle,
                color: "from-red-500 to-red-600"
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div 
                  key={item.title} 
                  className="group overflow-hidden rounded-xl border border-white/20 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:border-[#f39c12]/50 hover:bg-white/10 hover:shadow-xl"
                  style={{
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  <div className="mb-3 flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${item.color} shadow-md`}>
                      <Icon className="h-5 w-5 text-white" strokeWidth={2.5} />
                    </div>
                    <p className="text-lg font-bold text-[#f39c12]">{item.title}</p>
                  </div>
                  <p className="text-base text-blue-100/80">{item.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Additional info box */}
          <div className="mt-8 rounded-xl border border-[#f39c12]/30 bg-gradient-to-r from-[#e67e22]/10 to-[#f39c12]/10 p-6 backdrop-blur-sm">
            <p className="text-center text-sm font-semibold text-white md:text-base">
              प्रत्येक विश्लेषण <span className="text-[#f39c12]">7-Point Logic</span> प्रणालीमा आधारित छ
            </p>
          </div>
        </section>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col items-center gap-4 rounded-2xl border border-white/20 bg-gradient-to-br from-white/10 to-white/5 p-8 backdrop-blur-md">
            <p className="text-xl font-bold text-white md:text-2xl">
              JAI सँग सुरु गर्नुहोस्
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button className="group rounded-lg border-2 border-white/20 bg-white/5 px-6 py-3 font-bold text-white transition-all duration-300 hover:border-[#f39c12]/50 hover:bg-white/10">
                Claim Lab जानुहोस्
                <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
              </button>
              <button className="group rounded-lg border-2 border-[#f39c12] bg-gradient-to-r from-[#e67e22] to-[#f39c12] px-6 py-3 font-bold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/40">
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

export default About;