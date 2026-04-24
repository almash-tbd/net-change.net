"use client";

import React from "react";
import { useParams, notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { services, projects, Project } from "@/data/site-data";
import { ProjectCard } from "@/components/ProjectCard";
import { 
  ArrowRight, 
  CheckCircle2, 
  Zap, 
  Shield, 
  Target, 
  Cpu, 
  BarChart, 
  Code2, 
  Plus, 
  Minus,
  Briefcase,
  Layers,
  Search,
  Settings,
  Rocket,
  Wrench,
  Terminal,
  Globe,
  Database,
  ArrowLeft
} from "lucide-react";
import { StandardHero } from "@/components/StandardHero";

// Types for localized content if missing in site-data
interface UseCase {
  title: string;
  description: string;
  image: string;
}

interface TechStackItem {
  name: string;
  category: "Frontend" | "Backend" | "Tools";
}

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);

  if (!service) notFound();

  // Related Projects logic
  const relatedProjects = projects
    .filter((p) => p.category === service.category || p.category === service.title)
    .slice(0, 3);

  // Fallback / Default Data for Sections
  const offerings = service.detailContent?.keyFeatures?.map(f => f.title) || service.features || [];
  
  const processSteps = [
    { title: "Analysis", icon: Search, desc: "In-depth discovery and requirement gathering." },
    { title: "Planning", icon: Target, desc: "Strategic roadmap and architecture design." },
    { title: "Design", icon: Layers, desc: "User-centric UI/UX and system modeling." },
    { title: "Development", icon: Code2, desc: "Agile engineering and iterative builds." },
    { title: "Testing", icon: Shield, desc: "Rigorous QA and performance validation." },
    { title: "Deployment", icon: Rocket, desc: "Seamless launch and infrastructure setup." }
  ];

  const useCases: UseCase[] = service.detailContent?.useCases || [
    { title: "Enterprise Scaling", description: "Modernizing legacy systems for high-volume operations.", image: "/images/projects/erp-system.png" },
    { title: "Product Launch", description: "Rapid MVP development for market entry.", image: "/images/projects/saas-platform.png" },
    { title: "Workflow Automation", description: "Streamlining complex business processes with digital tools.", image: "/images/projects/uiux-redesign.png" }
  ];

  const defaultTechStack: TechStackItem[] = [
    { name: "React", category: "Frontend" },
    { name: "Node.js", category: "Backend" },
    { name: "AWS", category: "Tools" },
    { name: "Next.js", category: "Frontend" },
    { name: "PostgreSQL", category: "Backend" },
    { name: "Docker", category: "Tools" }
  ];

  const techStack = service.detailContent?.technologies?.map(t => ({
    name: t.name,
    category: (t.name.toLowerCase().includes("react") || t.name.toLowerCase().includes("next") ? "Frontend" : 
               t.name.toLowerCase().includes("node") || t.name.toLowerCase().includes("sql") ? "Backend" : "Tools") as any
  })) || defaultTechStack;

  const faqs = service.detailContent?.faqs?.slice(0, 5) || [
    { question: "How long does a typical project take?", answer: "Timelines vary by scope, typically ranging from 3 to 9 months." },
    { question: "Do you offer post-launch support?", answer: "Yes, we provide ongoing maintenance and optimization packages." },
    { question: "Can you integrate with existing systems?", answer: "Absolutely, we specialize in seamless API and data migrations." }
  ];

  const benefits = service.detailContent?.benefits || [
    { title: "Performance", description: "Architecture optimized for speed and low latency." },
    { title: "Scalability", description: "Blueprints designed to grow with your user base." },
    { title: "Efficiency", description: "Streamlined code and workflows for operational excellence." }
  ];

  return (
    <main className="bg-[#fcfdff] text-slate-900 overflow-x-hidden">
      
      <StandardHero 
        title={service.title}
        description={service.description}
        image={service.detailContent?.heroImage || service.image}
        category={service.category}
        label="Service Excellence"
        features={offerings.slice(0, 3)}
        backHref="/services"
        backText="Back to Services"
      />

      {/* 2. Overview */}
      <section className="py-24 px-6 sm:px-10 lg:px-20 bg-white">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="sticky top-32">
              <h2 className="text-xs font-black text-orange-500 uppercase tracking-[0.4em] mb-6 flex items-center gap-4">
                <div className="w-10 h-[1.5px] bg-orange-500" />
                Overview
              </h2>
              <h3 className="text-4xl md:text-5xl font-extrabold text-slate-950 leading-[1.1] tracking-tighter">
                Engineering <br/> <span className="italic text-slate-400">excellence</span> for the digital <span className="text-orange-500">core.</span>
              </h3>
            </div>
            <div className="space-y-6">
              <p className="text-lg md:text-xl text-slate-600 leading-relaxed font-medium">
                {service.detailContent?.overview || service.description}
              </p>
              <p className="text-base text-slate-500 leading-relaxed">
                At Net-MD, we don't just build solutions; we architect competitive advantages. Our approach is rooted in mathematical precision and a deep understanding of modern infrastructure, ensuring that every line of code translates into business growth and operational resilience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Key Offerings */}
      <section className="py-24 px-6 sm:px-10 lg:px-20 bg-slate-50">
        <div className="container mx-auto">
          <div className="max-w-2xl mb-16">
            <h2 className="text-xs font-black text-orange-500 uppercase tracking-[0.4em] mb-6">Capabilities</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-slate-950 leading-[1.1] tracking-tighter uppercase">
              Key <span className="text-orange-500">Offerings</span>
            </h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {offerings.map((offering, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="p-10 bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500 group"
              >
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-orange-500 mb-8 border border-slate-100 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-500">
                  <CheckCircle2 size={24} />
                </div>
                <h4 className="text-xl font-bold text-slate-950 mb-4 group-hover:text-orange-600 transition-colors uppercase tracking-tight">{offering}</h4>
                <p className="text-base text-slate-500 leading-relaxed">
                  Tailored integration and high-performance execution for {offering.toLowerCase()} requirements.
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Process */}
      <section className="py-24 px-6 sm:px-10 lg:px-20 bg-white overflow-hidden">
        <div className="container mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-xs font-black text-orange-500 uppercase tracking-[0.4em] mb-6">Methodology</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-slate-950 leading-[1.1] tracking-tighter uppercase">
              Strategic <span className="text-orange-500 italic">Workflow</span>
            </h3>
          </div>
          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-px bg-slate-200 -translate-y-1/2 z-0" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 relative z-10">
              {processSteps.map((step, idx) => (
                <div key={idx} className="flex flex-col items-center text-center group">
                  <div className="w-20 h-20 rounded-full bg-white border-2 border-slate-100 flex items-center justify-center text-slate-400 mb-8 shadow-sm group-hover:border-orange-500 group-hover:text-orange-500 transition-all duration-500">
                    <step.icon size={28} />
                  </div>
                  <h4 className="text-base font-black text-slate-950 uppercase tracking-tight mb-3">{step.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed px-4">{step.desc}</p>
                  <div className="mt-6 text-xs font-black text-slate-200 group-hover:text-orange-200 transition-colors">0{idx+1}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Tech Stack */}
      <section className="py-24 px-6 sm:px-10 lg:px-20 bg-slate-950 text-white rounded-[4rem] mx-4 my-10">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-xs font-black text-orange-500 uppercase tracking-[0.4em] mb-6">Stack</h2>
              <h3 className="text-4xl md:text-6xl font-bold mb-10 leading-[1] uppercase tracking-tighter">
                Modern <br/> <span className="text-orange-500 italic">Technologies</span>
              </h3>
              <p className="text-slate-400 text-lg leading-relaxed max-w-md">
                We leverage the industry's most robust and scalable technologies to build future-proof solutions.
              </p>
            </div>
            <div className="space-y-10">
              {(["Frontend", "Backend", "Tools"] as const).map((cat) => (
                <div key={cat} className="border-b border-white/10 pb-8 last:border-0">
                  <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mb-6">{cat}</h4>
                  <div className="flex flex-wrap gap-3">
                    {techStack.filter(t => t.category === cat).map((tech, i) => (
                      <div key={i} className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-xl hover:bg-orange-500 hover:border-orange-500 transition-all duration-500 flex items-center gap-3">
                        <Terminal size={14} className="text-orange-500" />
                        <span className="text-xs font-bold uppercase tracking-widest">{tech.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Use Cases */}
      <section className="py-24 px-6 sm:px-10 lg:px-20 bg-white">
        <div className="container mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-xs font-black text-orange-500 uppercase tracking-[0.4em] mb-6">Scenarios</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-slate-950 leading-[1.1] tracking-tighter uppercase">
              Real-World <span className="text-slate-400">Applications</span>
            </h3>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {useCases.map((useCase, idx) => (
              <div key={idx} className="flex flex-col gap-8 group">
                <div className="aspect-4/5 bg-slate-50 rounded-[2.5rem] border border-slate-100 flex items-center justify-center relative overflow-hidden">
                   <Image 
                     src={useCase.image} 
                     alt={useCase.title} 
                     fill 
                     className="object-cover group-hover:scale-110 transition-all duration-700" 
                   />
                   <div className="absolute inset-0 bg-linear-to-b from-transparent to-slate-900/40 opacity-0 group-hover:opacity-100 transition-all duration-700" />
                   <div className="absolute top-8 left-8 text-[10px] font-black text-white/80 uppercase tracking-widest drop-shadow-sm">Case 0{idx+1}</div>
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-slate-950 mb-3">{useCase.title}</h4>
                  <p className="text-base text-slate-500 leading-relaxed">{useCase.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Benefits */}
      <section className="py-24 px-6 sm:px-10 lg:px-20 bg-slate-50">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-1 gap-10">
                {benefits.map((benefit, idx) => (
                  <div key={idx} className="flex gap-8 group">
                    <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex flex-col items-center justify-center border border-slate-100 shrink-0 group-hover:bg-orange-500 group-hover:text-white transition-all duration-500">
                       <Zap size={24} className={idx % 2 === 0 ? "text-orange-500 group-hover:text-white" : "text-slate-400 group-hover:text-white"} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-slate-950 mb-2 uppercase tracking-tight">{benefit.title}</h4>
                      <p className="text-base text-slate-500 leading-relaxed max-w-sm">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-xs font-black text-orange-500 uppercase tracking-[0.4em] mb-6">Value</h2>
              <h3 className="text-4xl md:text-6xl font-extrabold text-slate-950 leading-[1] uppercase tracking-tighter mb-8">
                Core <br/> <span className="text-orange-500 italic">Advantages.</span>
              </h3>
              <p className="text-lg text-slate-600 leading-relaxed mb-10 max-w-md">
                Choosing Net-MD means investing in a partnership that prioritizes your project's long-term viability and performance.
              </p>
              <div className="w-20 h-1 bg-orange-500" />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-24 px-6 sm:px-10 lg:px-20 bg-white">
          <div className="container mx-auto">
            <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
              <div className="max-w-2xl">
                <h2 className="text-xs font-black text-orange-500 uppercase tracking-[0.4em] mb-6">Portfolio</h2>
                <h3 className="text-4xl md:text-5xl font-extrabold text-slate-950 leading-[1.1] tracking-tighter uppercase">
                  Related <span className="text-orange-500">Success Stories</span>
                </h3>
              </div>
              <Link href="/projects" className="group flex items-center gap-4 text-xs font-black uppercase tracking-[0.3em] text-slate-950 hover:text-orange-500 transition-colors pb-2 border-b-2 border-slate-100 hover:border-orange-500">
                All Projects <ArrowRight size={16} />
              </Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {relatedProjects.map((project, idx) => (
                <ProjectCard key={project.id} project={project} index={idx} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. FAQ */}
      <section className="py-24 px-6 sm:px-10 lg:px-20 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-xs font-black text-orange-500 uppercase tracking-[0.4em] mb-6">Intelligence</h2>
              <h3 className="text-4xl md:text-5xl font-extrabold text-slate-950 leading-[1.1] tracking-tighter uppercase">
                Common <span className="text-slate-400">Questions</span>
              </h3>
            </div>
            
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <FAQItem key={idx} question={faq.question} answer={faq.answer} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. CTA */}
      <section className="py-24 px-6 sm:px-10 lg:px-20 bg-white overflow-hidden">
        <div className="container mx-auto">
          <div className="bg-slate-950 rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden group">
            {/* Animated BG elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-linear-to-l from-orange-500/10 to-transparent skew-x-12 translate-x-20" />
            <div className="absolute bottom-0 left-0 w-1/3 h-full bg-linear-to-r from-orange-500/5 to-transparent -skew-x-12 -translate-x-20" />
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-bold text-white uppercase tracking-tighter leading-tight mb-10">
                Ready to <span className="text-orange-500 italic">Architect</span> Your <br/> Next Breakthrough?
              </h2>
              <p className="text-slate-400 text-lg md:text-xl leading-relaxed mb-16 max-w-2xl mx-auto">
                Join forces with our elite engineering teams to modernize your core logic and drive rapid digital growth.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                <Link 
                  href="/contact" 
                  className="w-full sm:w-auto px-10 py-5 bg-orange-500 text-white font-black uppercase tracking-widest rounded-2xl hover:bg-white hover:text-orange-600 transition-all duration-500 shadow-2xl shadow-orange-500/20"
                >
                  Start Consultation
                </Link>
                <Link 
                  href="/projects" 
                  className="w-full sm:w-auto px-10 py-5 bg-white/5 text-white border border-white/10 font-black uppercase tracking-widest rounded-2xl hover:bg-white/10 transition-all duration-500 backdrop-blur-md"
                >
                  View Our Work
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = React.useState(false);
  
  return (
    <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm transition-all duration-300">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 md:p-8 flex items-center justify-between text-left group"
      >
        <span className="text-lg md:text-xl font-bold text-slate-950 group-hover:text-orange-500 transition-colors uppercase tracking-tight">
          {question}
        </span>
        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${isOpen ? 'bg-orange-500 text-white rotate-180' : 'bg-slate-50 text-slate-400'}`}>
          {isOpen ? <Minus size={20} /> : <Plus size={20} />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="px-6 md:px-8 pb-6 md:pb-8 text-slate-500 leading-relaxed">
              <div className="pt-4 border-t border-slate-100 text-base">
                {answer}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
