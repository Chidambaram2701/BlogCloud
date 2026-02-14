
import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { blogStore } from '../blogStore';
import { BlogPost } from '../types';

const BlogPostView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (id) {
      const foundPost = blogStore.getById(id);
      if (foundPost) {
        setPost(foundPost);
        blogStore.incrementView(id);
      } else {
        navigate('/blogs');
      }
    }

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [id, navigate]);

  if (!post) return null;

  return (
    <div className="animate-in fade-in duration-700">
      <div className="fixed top-0 left-0 h-1 bg-primary z-[60] transition-all duration-100" style={{ width: `${scrollProgress}%` }}></div>
      
      <main className="relative">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <Link to="/blogs" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-primary transition-colors group">
            <span className="material-icons-outlined text-lg group-hover:-translate-x-1 transition-transform">arrow_back</span>
            Back to Blogs
          </Link>
        </div>

        <div className="w-full h-[50vh] relative overflow-hidden bg-slate-200">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background-light to-transparent opacity-60"></div>
        </div>

        <article className="max-w-4xl mx-auto px-6 -mt-32 relative z-10">
          <header className="bg-white p-8 md:p-12 rounded-xl shadow-xl shadow-slate-200/50 border border-slate-100">
            <div className="flex items-center flex-wrap gap-y-2 gap-x-4 mb-6">
              <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest rounded">{post.category}</span>
              <span className="text-slate-300 text-xs hidden sm:inline">•</span>
              <span className="text-slate-500 text-xs font-medium uppercase">{post.readTime}</span>
              <span className="text-slate-300 text-xs hidden sm:inline">•</span>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1 text-slate-500 text-xs font-bold uppercase">
                  <span className="material-icons text-[14px]">favorite_border</span> {post.likes.toLocaleString()}
                </span>
                <span className="flex items-center gap-1 text-slate-500 text-xs font-bold uppercase">
                  <span className="material-icons text-[14px]">chat_bubble_outline</span> {post.comments.toLocaleString()}
                </span>
                <span className="flex items-center gap-1 text-slate-500 text-xs font-bold uppercase">
                  <span className="material-icons text-[14px]">visibility</span> {post.views.toLocaleString()}
                </span>
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-8">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center justify-between gap-6 pt-8 border-t border-slate-100">
              <div className="flex items-center gap-4">
                <img src={post.author.avatar} alt={post.author.name} className="w-12 h-12 rounded-full ring-2 ring-primary/20" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{post.author.name}</span>
                  </div>
                  <p className="text-slate-500 text-sm">{post.date} · {post.author.role}</p>
                </div>
              </div>
            </div>
          </header>

          <div className="mt-16 prose prose-slate prose-lg max-w-none prose-headings:font-extrabold prose-headings:tracking-tight prose-a:text-primary">
            {post.content.split('\n').map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </article>
      </main>
    </div>
  );
};

export default BlogPostView;
