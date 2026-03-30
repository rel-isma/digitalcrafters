'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { ArrowRight, Code2, Command, Cpu, Globe, Layers, Lock, Mail, MapPin, Smartphone, Sparkles, Zap } from 'lucide-react';

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white/30 font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-xl border-b border-white/5 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between text-sm font-medium text-white/80">
          <Link href="/" className="flex items-center gap-2 text-white hover:opacity-80 transition-opacity">
            <Command className="w-5 h-5" />
            <span className="font-semibold tracking-tight">Digital Crafters</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="#expertise" className="hover:text-white transition-colors">Expertise</Link>
            <Link href="#performance" className="hover:text-white transition-colors">Performance</Link>
            <Link href="#contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
          <Link href="#contact" className="bg-white text-black px-4 py-1.5 rounded-full text-xs font-semibold hover:scale-105 transition-transform">
            Start Project
          </Link>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section ref={heroRef} className="relative h-[100svh] flex items-center justify-center overflow-hidden">
          <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
            <Image
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2850&q=80"
              alt="Team collaborating"
              fill
              className="object-cover opacity-40"
              priority
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/50 to-black" />
          </motion.div>

          <div className="relative z-10 max-w-5xl mx-auto px-6 text-center mt-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.21, 0.47, 0.32, 0.98] }}
            >
              <h1 className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tighter leading-[0.9] mb-6">
                World-class web. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
                  Elite IT solutions.
                </span>
              </h1>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className="text-xl md:text-3xl text-white/60 font-medium tracking-tight max-w-3xl mx-auto mb-10"
            >
              We are Digital Crafters. From stunning websites to comprehensive IT infrastructure, we engineer everything you need to become the best in the world.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="#contact" className="h-14 px-8 rounded-full bg-white text-black font-semibold text-lg hover:bg-white/90 transition-colors flex items-center gap-2 group">
                Work with us
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Bento Grid Section */}
        <section id="expertise" className="py-32 bg-black relative z-10">
          <div className="max-w-7xl mx-auto px-6">
            <FadeIn>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">Expertise.</h2>
              <p className="text-xl text-white/50 font-medium tracking-tight mb-16 max-w-2xl">
                Everything you need to scale your digital presence, engineered to perfection.
              </p>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {/* Large Feature */}
              <FadeIn className="md:col-span-2 relative h-[500px] rounded-3xl bg-[#111] border border-white/5 overflow-hidden group">
                <div className="absolute inset-0">
                  <Image
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80"
                    alt="E-commerce Analytics"
                    fill
                    className="object-cover opacity-50 group-hover:opacity-60 transition-opacity duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 p-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center">
                      <Globe className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-sm font-semibold tracking-widest uppercase text-white/80">Commerce</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">High-Performance Stores.</h3>
                  <p className="text-lg text-white/60 max-w-md">Custom Shopify and headless commerce solutions built for massive scale and conversion.</p>
                </div>
              </FadeIn>

              {/* Small Feature 1 */}
              <FadeIn delay={0.1} className="relative h-[500px] rounded-3xl bg-[#111] border border-white/5 overflow-hidden group p-10 flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center">
                    <Smartphone className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-sm font-semibold tracking-widest uppercase text-white/80">Mobile First</span>
                </div>
                <h3 className="text-3xl font-bold tracking-tight mb-3">Flawless on every device.</h3>
                <p className="text-white/60">Responsive isn't enough. We design native-feeling web experiences.</p>
                <div className="mt-auto relative flex-1 w-full rounded-2xl overflow-hidden border border-white/10">
                  <Image
                    src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=400&q=80"
                    alt="Mobile UI"
                    fill
                    className="object-cover opacity-70 group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </FadeIn>

              {/* Small Feature 2 */}
              <FadeIn delay={0.2} className="relative h-[500px] rounded-3xl bg-[#111] border border-white/5 overflow-hidden group p-10 flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-sm font-semibold tracking-widest uppercase text-white/80">Speed</span>
                </div>
                <h3 className="text-3xl font-bold tracking-tight mb-3">Blazing fast.</h3>
                <p className="text-white/60">Optimized assets, edge caching, and modern frameworks.</p>
                <div className="mt-auto relative flex-1 w-full rounded-2xl overflow-hidden border border-white/10 bg-black/50 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl font-bold tracking-tighter text-white mb-1">99<span className="text-3xl text-white/50">/100</span></div>
                    <div className="text-sm font-medium text-white/40 uppercase tracking-widest">Performance Score</div>
                  </div>
                </div>
              </FadeIn>

              {/* Large Feature 2 */}
              <FadeIn delay={0.3} className="md:col-span-2 relative h-[500px] rounded-3xl bg-[#111] border border-white/5 overflow-hidden group">
                <div className="absolute inset-0">
                  <Image
                    src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80"
                    alt="Development Coding"
                    fill
                    className="object-cover opacity-40 group-hover:opacity-50 transition-opacity duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
                </div>
                <div className="absolute inset-y-0 left-0 p-10 flex flex-col justify-center max-w-xl">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center">
                      <Code2 className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-sm font-semibold tracking-widest uppercase text-white/80">Architecture</span>
                  </div>
                  <h3 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Bespoke Web Apps.</h3>
                  <p className="text-lg text-white/60">
                    From complex SaaS dashboards to internal tools. We build scalable, secure, and maintainable software tailored to your exact business logic.
                  </p>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* Immersive Feature Section */}
        <section id="performance" className="py-32 bg-black relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center gap-16">
              <div className="w-full md:w-1/2">
                <FadeIn>
                  <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
                    Details matter. <br />
                    <span className="text-white/40">A lot.</span>
                  </h2>
                  <p className="text-xl text-white/60 mb-8 leading-relaxed">
                    We obsess over every micro-interaction, every line of code, and every pixel. It's not just about looking good; it's about feeling right.
                  </p>
                  
                  <ul className="space-y-6">
                    {[
                      { icon: Layers, title: "Clean Architecture", desc: "Maintainable, scalable codebases." },
                      { icon: Sparkles, title: "Fluid Animations", desc: "60fps hardware-accelerated motion." },
                      { icon: Lock, title: "Enterprise Security", desc: "Built-in protection from day one." }
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-[#111] border border-white/10 flex items-center justify-center shrink-0">
                          <item.icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="text-lg font-bold tracking-tight">{item.title}</h4>
                          <p className="text-white/50">{item.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </FadeIn>
              </div>
              
              <div className="w-full md:w-1/2">
                <FadeIn delay={0.2} className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden border border-white/10">
                  <Image
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80"
                    alt="CEO Portrait"
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 p-8">
                    <p className="text-white font-medium text-lg">"We don't just write code. We engineer growth."</p>
                    <p className="text-white/60 text-sm mt-2">— Marcus Chen, CEO</p>
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 md:py-48 bg-black relative overflow-hidden border-t border-white/5">
          {/* Atmospheric background glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] opacity-20 pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent blur-[100px] rounded-full mix-blend-screen" />
          </div>

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
              {/* Left: Info */}
              <div className="flex flex-col justify-center">
                <FadeIn>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/80 text-xs font-semibold tracking-wide uppercase mb-8">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    Available for new projects
                  </div>
                  <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-[1.1]">
                    Let's build <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">the future.</span>
                  </h2>
                  <p className="text-xl text-white/50 mb-12 max-w-md leading-relaxed">
                    Whether you have a clear vision or just a spark of an idea, we're here to help you engineer it into reality.
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors group">
                      <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <Mail className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="text-sm font-semibold text-white/40 mb-2">Email us</h4>
                      <p className="text-lg font-medium text-white">hello@crafters.dev</p>
                    </div>
                    <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors group">
                      <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="text-sm font-semibold text-white/40 mb-2">Visit us</h4>
                      <p className="text-lg font-medium text-white">1 Infinite Loop<br/>Cupertino, CA</p>
                    </div>
                  </div>
                </FadeIn>
              </div>
              
              {/* Right: Form */}
              <div className="relative">
                <FadeIn delay={0.2}>
                  {/* Decorative glow behind form */}
                  <div className="absolute -inset-4 bg-gradient-to-tr from-white/10 to-transparent blur-2xl rounded-[40px] -z-10" />
                  
                  <form className="bg-[#0a0a0a]/80 backdrop-blur-2xl border border-white/10 rounded-[32px] p-8 md:p-12 shadow-2xl relative overflow-hidden" onSubmit={(e) => e.preventDefault()}>
                    {/* Subtle inner top glow */}
                    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                    
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-white/60 ml-1">First Name</label>
                          <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-white/20 focus:bg-white/10 transition-all" placeholder="John" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-white/60 ml-1">Last Name</label>
                          <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-white/20 focus:bg-white/10 transition-all" placeholder="Doe" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-white/60 ml-1">Email Address</label>
                        <input type="email" className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-white/20 focus:bg-white/10 transition-all" placeholder="john@example.com" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-white/60 ml-1">Project Details</label>
                        <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-white/20 focus:bg-white/10 transition-all resize-none" placeholder="Tell us about your vision..."></textarea>
                      </div>
                      <button className="w-full h-14 mt-4 rounded-2xl bg-white text-black font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group">
                        Send Message
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </form>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 text-white/80">
            <Command className="w-5 h-5" />
            <span className="font-semibold tracking-tight">Digital Crafters</span>
          </div>
          <div className="flex items-center gap-8 text-sm font-medium text-white/40">
            <Link href="#" className="hover:text-white transition-colors">Twitter</Link>
            <Link href="#" className="hover:text-white transition-colors">LinkedIn</Link>
            <Link href="#" className="hover:text-white transition-colors">Dribbble</Link>
          </div>
          <p className="text-sm text-white/40 font-medium">
            © {new Date().getFullYear()} Digital Crafters.
          </p>
        </div>
      </footer>
    </div>
  );
}

