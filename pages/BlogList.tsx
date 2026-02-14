

import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getBlogs } from '../services/api';
import { BlogPost } from '../types';

const BlogList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [allPosts, setAllPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const data = await getBlogs();
        setAllPosts(data);
        setError(null);
      } catch (err: any) {
        console.error("Failed to fetch blogs:", err);
        setError('Failed to load blogs. Please check your connection and try again.');
        // Fallback to empty list or mock if needed, but for now show error
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const filteredPosts = useMemo(() => {
    if (!allPosts) return [];
    return allPosts.filter(post =>
      post.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.author?.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, allPosts]);

  if (loading) {
    return (
      <div className="min-h-screen pt-40 flex justify-center items-start">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#137fec] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 font-medium">Loading amazing content...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen pt-40 px-4">
        <div className="max-w-2xl mx-auto bg-red-50 text-red-800 p-8 rounded-2xl border border-red-100 text-center">
          <span className="material-icons text-5xl mb-4">error_outline</span>
          <h3 className="text-xl font-bold mb-2">Connection Error</h3>
          <p className="mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-red-100 hover:bg-red-200 text-red-900 px-6 py-2 rounded-lg font-bold transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <div className="mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <div className="text-[#137fec] font-black tracking-[0.2em] uppercase text-[10px] mb-4">Discovery Engine</div>
          <h1 className="text-5xl lg:text-6xl font-[900] text-[#1e293b] mb-5 tracking-tight">Explore the Cloud.</h1>
          <p className="text-slate-500 text-lg lg:text-xl font-medium leading-relaxed opacity-80">
            Insights, tutorials, and architectural deep-dives from the world's leading experts in modern cloud infrastructure.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-5 w-full lg:w-auto">
          <div className="relative w-full sm:w-96 group">
            <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
              <span className="material-icons-outlined text-2xl">search</span>
            </span>
            <input
              className="block w-full pl-12 pr-6 py-4.5 border border-white bg-white/50 backdrop-blur-md rounded-2xl placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-base font-semibold shadow-sm"
              placeholder="Search by topic, author..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              type="text"
            />
          </div>
          <div className="flex items-center gap-3 text-[14px] font-black text-slate-600 bg-white/70 backdrop-blur-md px-6 py-4.5 rounded-2xl border border-white shadow-sm whitespace-nowrap">
            <span className="text-primary">{filteredPosts.length}</span> Active Posts
          </div>
        </div>
      </div>

      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredPosts.map(post => (
            <article key={post.id} className="bg-white/40 backdrop-blur-sm rounded-[2.5rem] shadow-sm border border-white overflow-hidden hover:shadow-[0_48px_96px_rgba(0,0,0,0.06)] hover:-translate-y-2 transition-all duration-500 group">
              <Link to={`/post/${post.id}`}>
                <div className="relative h-60 w-full overflow-hidden">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={post.image || 'https://via.placeholder.com/800x600?text=No+Image'} alt={post.title} />
                  <div className="absolute top-5 left-5">
                    <span className="bg-[#137fec] text-white text-[9px] font-black px-3.5 py-1.5 rounded-lg uppercase tracking-[0.15em] shadow-lg">{post.category}</span>
                  </div>
                </div>
                <div className="p-10">
                  <h2 className="text-2xl font-black text-[#1e293b] mb-4 line-clamp-2 group-hover:text-primary transition-colors leading-tight">{post.title}</h2>
                  <p className="text-slate-500 text-[15px] font-medium mb-10 line-clamp-2 leading-relaxed">{post.excerpt}</p>

                  {/* Metadata Bar */}
                  <div className="flex items-center gap-4 mb-8">
                    <div className="flex items-center gap-1.5 text-slate-400">
                      <span className="material-icons text-[18px]">favorite_border</span>
                      <span className="text-[12px] font-bold">{post.likes?.toLocaleString() || 0}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-400">
                      <span className="material-icons text-[18px]">chat_bubble_outline</span>
                      <span className="text-[12px] font-bold">{post.comments?.toLocaleString() || 0}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-400">
                      <span className="material-icons text-[18px]">visibility</span>
                      <span className="text-[12px] font-bold">{post.views?.toLocaleString() || 0}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-auto pt-8 border-t border-slate-100/50">
                    <div className="flex items-center gap-3">
                      <img className="w-10 h-10 rounded-full border border-white shadow-sm" src={post.author?.avatar || 'https://via.placeholder.com/150'} alt={post.author?.name || 'Unknown'} />
                      <div>
                        <p className="text-[14px] font-black text-[#1e293b]">{post.author?.name || 'Anonymous'}</p>
                        <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">{post.date}</p>
                      </div>
                    </div>
                    <span className="flex items-center text-primary font-black text-[13px] uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                      Read <span className="material-icons text-lg ml-1.5">east</span>
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="py-32 text-center bg-white/40 backdrop-blur-md rounded-[3rem] border border-white shadow-sm">
          <span className="material-icons-outlined text-[#137fec] text-7xl mb-6 opacity-40">cloud_off</span>
          <h3 className="text-2xl font-black text-[#1e293b]">No results found</h3>
          <p className="text-slate-500 mt-3 font-medium text-lg">Try searching for broader terms like "Architecture" or "AI".</p>
        </div>
      )}
    </div>
  );
};

export default BlogList;
