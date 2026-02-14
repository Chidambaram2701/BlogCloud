
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { blogStore } from '../blogStore';
import { BlogPost } from '../types';

const Home: React.FC = () => {
  const [featuredPosts, setFeaturedPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    setFeaturedPosts(blogStore.getAll().slice(0, 3));
  }, []);

  return (
    <div className="animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-32 lg:pt-40 lg:pb-48">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl lg:text-[84px] font-[900] tracking-[-0.04em] text-[#1e293b] mb-10 leading-[1] max-w-5xl mx-auto">
            Empower Your Ideas with <br/> 
            <span className="text-[#137fec] block mt-4">Cloud Blogging</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg lg:text-[21px] text-slate-500 mb-14 leading-[1.6] font-medium opacity-90">
            The fastest, most secure way to share your stories with the world. Scale 
            your readership on our global cloud infrastructure with professional 
            tools built for modern creators.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <Link 
              to="/create" 
              className="w-full sm:w-auto bg-[#137fec] hover:bg-[#1171d1] text-white px-12 py-4.5 rounded-2xl font-black text-base transition-all shadow-[0_24px_48px_-12px_rgba(19,127,236,0.4)] flex items-center justify-center gap-2 group hover:-translate-y-1 active:scale-[0.98]"
            >
              Start Writing for Free 
              <span className="material-icons text-xl transition-transform group-hover:translate-x-1">arrow_forward</span>
            </Link>
            <Link to="/blogs" className="w-full sm:w-auto bg-white/80 backdrop-blur-md border border-white text-slate-900 px-12 py-4.5 rounded-2xl font-black text-base hover:bg-white transition-all shadow-[0_8px_20px_rgba(0,0,0,0.04)] flex items-center justify-center">
              Browse Archive
            </Link>
          </div>

          <div className="mt-32 max-w-6xl mx-auto relative px-4">
             <div className="absolute inset-0 bg-[#137fec]/5 rounded-[4rem] -z-10 scale-105 blur-3xl"></div>
             <div className="relative rounded-[2.5rem] border border-white shadow-[0_48px_96px_-24px_rgba(0,0,0,0.12)] overflow-hidden bg-white/40 backdrop-blur-sm p-3">
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426" 
                alt="Dashboard Preview" 
                className="w-full h-auto rounded-[1.8rem] opacity-90"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts Section */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-4">
            <div className="max-w-xl text-center md:text-left">
              <h2 className="text-[#137fec] font-black tracking-[0.25em] uppercase text-[11px] mb-4">Featured Insights</h2>
              <h3 className="text-4xl lg:text-5xl font-black text-[#1e293b] tracking-tight leading-tight">Latest from the cloud community</h3>
            </div>
            <Link to="/blogs" className="text-[#137fec] font-black flex items-center gap-2 hover:gap-3 transition-all group py-2">
              View all posts <span className="material-icons text-lg">east</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {featuredPosts.map(post => (
              <article key={post.id} className="group bg-white/60 backdrop-blur-sm rounded-[2.5rem] overflow-hidden border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_48px_96px_rgba(19,127,236,0.1)] transition-all duration-700 hover:-translate-y-3">
                <Link to={`/post/${post.id}`}>
                  <div className="relative h-72 overflow-hidden">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                    <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-md text-[#137fec] text-[10px] font-black px-4 py-2 rounded-xl uppercase tracking-widest shadow-lg">
                      {post.category}
                    </div>
                  </div>
                  <div className="p-10">
                    <div className="flex items-center gap-5 text-[12px] font-black text-slate-400 mb-6 uppercase tracking-[0.1em]">
                      <span className="flex items-center gap-2"><span className="material-icons text-lg text-[#137fec]">calendar_today</span> {post.date}</span>
                      <span className="flex items-center gap-2"><span className="material-icons text-lg text-[#137fec]">visibility</span> {post.views}</span>
                    </div>
                    <h4 className="text-2xl font-[900] text-[#1e293b] mb-5 group-hover:text-[#137fec] transition-colors leading-tight">{post.title}</h4>
                    <p className="text-slate-500 mb-8 line-clamp-2 text-[16px] leading-relaxed font-medium">{post.excerpt}</p>
                    <div className="flex items-center justify-between pt-8 border-t border-slate-100/50">
                      <div className="flex items-center gap-3">
                        <img src={post.author.avatar} alt={post.author.name} className="w-11 h-11 rounded-full ring-4 ring-blue-50/50" />
                        <span className="text-[15px] font-black text-slate-700">{post.author.name}</span>
                      </div>
                      <div className="w-12 h-12 rounded-2xl bg-[#137fec] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-4 group-hover:translate-x-0 shadow-xl shadow-blue-500/30">
                        <span className="material-icons text-2xl">arrow_forward</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Modern Newsletter Section */}
      <section className="py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#137fec] rounded-[4rem] p-12 lg:p-24 relative overflow-hidden shadow-[0_60px_120px_-20px_rgba(19,127,236,0.35)]">
            <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-white/10 rounded-full blur-[120px]"></div>
            <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-blue-400/20 rounded-full blur-[100px]"></div>
            
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16 text-white">
              <div className="max-w-xl text-center lg:text-left">
                <h2 className="text-4xl lg:text-[64px] font-[900] mb-8 tracking-tight leading-[1.05]">Ready for the <br/>cloud journey?</h2>
                <p className="text-blue-50 text-xl leading-relaxed font-medium opacity-90">
                  Join over 50,000 creators who trust Cloud Blog for their digital publishing needs. No credit card required.
                </p>
              </div>
              <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-4 bg-white/10 p-3 rounded-[2.5rem] backdrop-blur-xl border border-white/20 shadow-2xl">
                <input 
                  className="flex-grow min-w-[340px] px-8 py-5.5 rounded-[1.8rem] border-none bg-white text-slate-900 focus:ring-4 focus:ring-white/30 text-base font-bold placeholder:text-slate-400 outline-none" 
                  placeholder="Enter your work email" 
                  type="email" 
                />
                <button className="bg-white text-[#137fec] font-[900] px-14 py-5.5 rounded-[1.8rem] hover:bg-blue-50 transition-all shadow-xl active:scale-[0.98] whitespace-nowrap text-base uppercase tracking-wider">
                  Join Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
