"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useState } from "react";
import { MessageCircle, Send, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { submissionFormSchema } from "@/lib/validations/submission";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const form = useForm({
    resolver: zodResolver(submissionFormSchema),
    defaultValues: {
      name: "",
      question: "",
      category: undefined,
    },
  });

  async function onSubmit(values: z.infer<typeof submissionFormSchema>) {
    try {
      const response = await fetch('/api/v1/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const result = await response.json();

      if (!response.ok) {
        if (result.errors) {
          // Handle validation errors
          Object.entries(result.errors).forEach(([field, messages]) => {
            form.setError(field as any, { message: Array.isArray(messages) ? messages[0] : messages });
          });
          return;
        }
        throw new Error(result.message || 'Failed to submit');
      }

      toast.success('सफल!', { description: 'तपाईंको प्रश्न प्राप्त भयो।' });
      form.reset();
      setSubmitted(true);
      
      // Hide success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      toast.error('त्रुटि', { 
        description: error instanceof Error ? error.message : 'पेश गर्न असफल भयो। कृपया पुन: प्रयास गर्नुहोस्।' 
      });
    }
  }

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
        
        <div className="relative mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#f39c12]/30 bg-[#f39c12]/10 px-4 py-1.5 backdrop-blur-sm">
            <MessageCircle className="h-4 w-4 text-[#f39c12]" />
            <span className="text-sm font-bold text-[#f39c12]">Ask Questions</span>
          </div>
          
          <h1 className="mb-4 bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-4xl font-black leading-tight text-transparent md:text-5xl lg:text-6xl">
            JAI लाई सोध्नुहोस्
          </h1>
          
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-blue-100/90 md:text-lg">
            तपाईंको प्रश्न, दाबी वा योजना पेश गर्नुहोस्। 
            JAI ले विश्लेषणयोग्य प्रश्नहरू छान्छ।
          </p>
        </div>
      </div>

      {/* Main Content */}
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        
        {/* Success Message */}
        {submitted && (
          <div className="mb-8 overflow-hidden rounded-2xl border-2 border-green-500/40 bg-gradient-to-br from-green-500/20 to-green-600/10 p-6 shadow-2xl backdrop-blur-md animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-green-500 shadow-lg">
                <CheckCircle2 className="h-6 w-6 text-white" strokeWidth={2.5} />
              </div>
              <div className="flex-1">
                <h3 className="mb-1 text-lg font-bold text-white">सफलतापूर्वक प्राप्त भयो!</h3>
                <p className="text-sm text-green-100">तपाईंको प्रश्न JAI ले प्राप्त गरेको छ। धन्यवाद!</p>
              </div>
            </div>
          </div>
        )}

        {/* Info Cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2">
          <div className="group overflow-hidden rounded-xl border border-white/20 bg-white/5 p-5 backdrop-blur-sm transition-all duration-300 hover:border-[#f39c12]/40 hover:bg-white/10">
            <div className="mb-2 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[#f39c12] transition-transform duration-300 group-hover:scale-110" />
              <h3 className="font-bold text-white">कसरी काम गर्छ?</h3>
            </div>
            <p className="text-sm text-blue-100/80">
              तपाईंको प्रश्न विश्लेषण गरिन्छ र सार्वजनिक रुपमा जवाफ दिइन्छ।
            </p>
          </div>
          
          <div className="group overflow-hidden rounded-xl border border-white/20 bg-white/5 p-5 backdrop-blur-sm transition-all duration-300 hover:border-[#f39c12]/40 hover:bg-white/10">
            <div className="mb-2 flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-blue-400 transition-transform duration-300 group-hover:scale-110" />
              <h3 className="font-bold text-white">ध्यान दिनुहोस्</h3>
            </div>
            <p className="text-sm text-blue-100/80">
              सबै प्रश्नको तुरुन्त जवाफ नहुन सक्छ।
            </p>
          </div>
        </div>

        {/* Form Container */}
        <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/10 to-white/5 p-6 shadow-2xl backdrop-blur-md sm:p-8 md:p-10">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              
              {/* Name Field */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base font-semibold text-white">
                      नाम (ऐच्छिक)
                    </FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="तपाईंको नाम" 
                        className="h-12 border-white/20 bg-white/5 text-white placeholder:text-blue-200/50 focus:border-[#f39c12]/50 focus:bg-white/10 focus:ring-2 focus:ring-[#f39c12]/20"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage className="text-red-300" />
                  </FormItem>
                )}
              />

              {/* Question Field */}
              <FormField
                control={form.control}
                name="question"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base font-semibold text-white">
                      प्रश्न / दाबी / योजना <span className="text-[#f39c12]">*</span>
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="तपाईंको प्रश्न यहाँ लेख्नुहोस्...&#10;&#10;उदाहरण: 'के नि:शुल्क शिक्षा सम्भव छ? यसको लागत कति लाग्छ?'"
                        rows={6}
                        className="resize-none border-white/20 bg-white/5 text-white placeholder:text-blue-200/50 focus:border-[#f39c12]/50 focus:bg-white/10 focus:ring-2 focus:ring-[#f39c12]/20"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-300" />
                  </FormItem>
                )}
              />

              {/* Category Field */}
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base font-semibold text-white">
                      क्षेत्र <span className="text-[#f39c12]">*</span>
                    </FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="h-12 border-white/20 bg-white/5 text-white focus:border-[#f39c12]/50 focus:ring-2 focus:ring-[#f39c12]/20">
                          <SelectValue 
                            placeholder="क्षेत्र छान्नुहोस्" 
                            className="text-blue-200/50"
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="border-white/20 bg-[#1a3a5c] text-white backdrop-blur-xl">
                        <SelectItem value="policy" className="focus:bg-[#f39c12]/20 focus:text-white">
                          नीति (Policy)
                        </SelectItem>
                        <SelectItem value="economy" className="focus:bg-[#f39c12]/20 focus:text-white">
                          अर्थतन्त्र (Economy)
                        </SelectItem>
                        <SelectItem value="governance" className="focus:bg-[#f39c12]/20 focus:text-white">
                          शासन (Governance)
                        </SelectItem>
                        <SelectItem value="election_process" className="focus:bg-[#f39c12]/20 focus:text-white">
                          निर्वाचन प्रक्रिया (Election Process)
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage className="text-red-300" />
                  </FormItem>
                )}
              />

              {/* Info Box */}
              <div className="rounded-xl border border-blue-400/30 bg-blue-500/10 p-5 backdrop-blur-sm">
                <div className="flex gap-3">
                  <AlertCircle className="h-5 w-5 flex-shrink-0 text-blue-300" />
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-blue-100">
                      महत्त्वपूर्ण जानकारी
                    </p>
                    <p className="text-sm leading-relaxed text-blue-200/80">
                      JAI ले प्रश्न छान्छ। सबैको जवाफ तुरुन्त दिइँदैन। 
                      तथ्यपरक र विश्लेषणयोग्य प्रश्नहरूलाई प्राथमिकता दिइन्छ।
                    </p>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <Button 
                type="submit" 
                disabled={form.formState.isSubmitting} 
                size="lg" 
                className="group h-14 w-full bg-gradient-to-r from-[#e67e22] to-[#f39c12] text-base font-bold text-white shadow-lg shadow-orange-500/30 transition-all hover:from-[#f39c12] hover:to-[#e67e22] hover:shadow-xl hover:shadow-orange-500/40 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
              >
                {form.formState.isSubmitting ? (
                  <>
                    <div className="mr-2 h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                    पठाउँदैछ...
                  </>
                ) : (
                  <>
                    पेश गर्नुहोस्
                    <Send className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </Button>
            </form>
          </Form>
        </div>

        {/* Additional Info */}
        <div className="mt-8 rounded-xl border border-white/20 bg-white/5 p-6 backdrop-blur-sm">
          <h3 className="mb-3 font-bold text-white">प्रश्न सोध्नु अघि</h3>
          <ul className="space-y-2 text-sm text-blue-100/80">
            <li className="flex items-start gap-2">
              <span className="mt-0.5 text-[#f39c12]">•</span>
              <span>स्पष्ट र विशिष्ट प्रश्न सोध्नुहोस्</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5 text-[#f39c12]">•</span>
              <span>तथ्यपरक र विश्लेषणयोग्य विषयवस्तु छान्नुहोस्</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5 text-[#f39c12]">•</span>
              <span>व्यक्तिगत वा राजनीतिक आक्रमण नगर्नुहोस्</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5 text-[#f39c12]">•</span>
              <span>सार्वजनिक हितको विषयमा केन्द्रित रहनुहोस्</span>
            </li>
          </ul>
        </div>
      </article>
    </div>
  );
};

export default Contact;