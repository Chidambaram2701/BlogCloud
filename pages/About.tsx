
import React from 'react';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section - Refined Mesh Background with #E3EDF8 */}
      <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-40 overflow-hidden bg-white">
        <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none overflow-hidden bg-gradient-to-b from-[#E3EDF8] to-white">
          <div className="absolute top-[-10%] left-[-5%] w-[70%] h-[70%] bg-[#E3EDF8] rounded-full blur-[140px] opacity-100"></div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_0%,#E3EDF8_0%,transparent_70%)] opacity-80"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#f5faff] rounded-full blur-[120px] opacity-50"></div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 backdrop-blur-sm border border-[#dbeafe] text-[#137fec] text-[12px] font-bold mb-10 shadow-sm animate-in slide-in-from-top-4 duration-1000">
            <span className="w-2 h-2 rounded-full bg-[#137fec] animate-pulse"></span>
            OUR MISSION & VISION
          </div>
          <h1 className="text-5xl lg:text-[72px] font-black text-[#1e293b] tracking-[-0.04em] mb-10 leading-[0.95] animate-in slide-in-from-bottom-4 duration-700">
            The future of publishing <br/> is <span className="text-primary">Cloud-Native.</span>
          </h1>
          <p className="text-xl lg:text-[22px] text-slate-500 max-w-3xl mx-auto leading-relaxed font-medium opacity-90 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-200">
            CloudBlog was built to empower modern storytellers and technical minds with high-performance tools that bridge the gap between imagination and global reach.
          </p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 bg-[#fbfcfd] border-y border-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-[3.5rem] overflow-hidden shadow-[0_48px_80px_-16px_rgba(19,127,236,0.12)] border-8 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=2072" 
                  alt="Modern Workspace" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-slate-50 max-w-[280px] animate-bounce-slow">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/30">
                    <span className="material-icons text-2xl">bolt</span>
                  </div>
                  <div>
                    <span className="block font-black text-slate-900 leading-none">99.9%</span>
                    <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">Uptime SLA</span>
                  </div>
                </div>
                <p className="text-sm text-slate-500 font-semibold leading-relaxed">
                  Enterprise-grade infrastructure optimized for speed and resilience.
                </p>
              </div>
            </div>

            <div className="space-y-10">
              <div>
                <h2 className="text-[#137fec] font-black tracking-[0.2em] uppercase text-xs mb-6">Our Philosophy</h2>
                <h3 className="text-4xl lg:text-5xl font-extrabold text-[#1e293b] mb-8 leading-[1.1] tracking-tight">
                  Empowering the world's most creative minds.
                </h3>
                <div className="space-y-6 text-slate-500 text-lg font-medium leading-relaxed">
                  <p>
                    We believe that writing should be as frictionless as deployment. In a world where edge computing and AI are redefining the digital landscape, your blogging platform should be the lighthouse.
                  </p>
                  <p>
                    CloudBlog integrates deep AI capabilities to help you refine your message, while our global infrastructure ensures your content is available instantly, from New York to Tokyo.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-10 pt-10 border-t border-slate-100">
                <div>
                  <div className="text-4xl font-black text-primary tracking-tight">50k+</div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-2">Active Creators</div>
                </div>
                <div>
                  <div className="text-4xl font-black text-primary tracking-tight">12M+</div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-2">Monthly Reads</div>
                </div>
                <div className="hidden md:block">
                  <div className="text-4xl font-black text-primary tracking-tight">120+</div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-2">Edge Nodes</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-[#137fec] font-black tracking-[0.2em] uppercase text-xs mb-4">The Platform</h2>
            <h3 className="text-4xl font-extrabold text-[#1e293b] tracking-tight">Why CloudBlog leads the way</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: 'auto_awesome', title: 'AI-Native Engine', desc: 'Harness Gemini to summarize complex ideas, suggest viral headlines, and automate your metadata strategy.' },
              { icon: 'public', title: 'Global Edge Fabric', desc: 'Replicated across 120+ points of presence. Sub-100ms load times for a seamless global reading experience.' },
              { icon: 'security', title: 'Hardened Security', desc: 'Enterprise-grade encryption and DDoS protection. Your intellectual property is safe on our sovereign cloud.' }
            ].map((feature, idx) => (
              <div key={idx} className="group relative p-12 rounded-[3rem] bg-[#f8fafc] border border-slate-100 hover:border-primary hover:bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_40px_80px_-24px_rgba(0,0,0,0.06)]">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm mb-10 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  <span className="material-icons text-3xl">{feature.icon}</span>
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-5 tracking-tight">{feature.title}</h3>
                <p className="text-slate-500 font-medium text-[16px] leading-relaxed">{feature.desc}</p>
                <div className="mt-8 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center gap-2 text-primary font-bold text-sm">
                  Learn more <span className="material-icons text-sm">arrow_forward</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#137fec] rounded-[4rem] p-12 lg:p-24 relative overflow-hidden shadow-[0_60px_100px_-20px_rgba(19,127,236,0.35)] text-center lg:text-left">
            <div className="absolute top-[-50%] right-[-10%] w-[100%] h-[150%] bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.12)_0%,transparent_60%)] -z-0"></div>
            <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/5 rounded-full blur-[100px]"></div>
            
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-20 text-white">
              <div className="max-w-2xl">
                <h2 className="text-4xl lg:text-6xl font-black mb-8 leading-[1.05] tracking-tight">Built by creators, <br/> shared with the world.</h2>
                <p className="text-blue-50 text-xl font-medium opacity-90 leading-relaxed mb-10 lg:mb-0">
                  Join the movement and start your cloud-native blog today. Our platform grows as your audience does.
                </p>
              </div>
              <div className="flex flex-col gap-4 w-full lg:w-auto">
                <Link to="/register" className="bg-white text-[#137fec] font-black px-12 py-6 rounded-2xl hover:bg-blue-50 transition-all shadow-2xl active:scale-[0.98] text-lg inline-flex items-center justify-center gap-3">
                  Start Your Journey <span className="material-icons font-black">arrow_forward</span>
                </Link>
                <Link to="/blogs" className="text-white/80 hover:text-white font-bold text-sm text-center transition-colors underline underline-offset-8 decoration-white/20 hover:decoration-white">
                  Browse public archive
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default About;
