
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { generateBlogSummary, researchTopic } from '../geminiService';
import { blogStore } from '../blogStore';
import { PostCategory } from '../types';

const CreatePost: React.FC = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<PostCategory>(PostCategory.TECHNOLOGY);
  const [isPublishing, setIsPublishing] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [researchData, setResearchData] = useState('');

  const handleAISummarize = async () => {
    if (!content) return;
    setIsProcessing(true);
    const summary = await generateBlogSummary(content);
    alert("AI Excerpt Suggestion:\n\n" + summary);
    setIsProcessing(false);
  };

  const handleResearch = async () => {
    if (!title) {
      alert("Please enter a title to research the topic.");
      return;
    }
    setIsProcessing(true);
    const result = await researchTopic(title);
    setResearchData(result);
    setIsProcessing(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsPublishing(true);
    
    // Create new post in mock backend
    const post = blogStore.save({
      title,
      content,
      excerpt: content.substring(0, 150) + '...',
      category,
      image: imageUrl || 'https://picsum.photos/800/600',
      author: {
        name: authorName,
        role: 'Cloud Creator',
        avatar: `https://i.pravatar.cc/150?u=${authorName}`,
        bio: 'Passionate about sharing cloud knowledge.'
      }
    });

    setTimeout(() => {
      setIsPublishing(false);
      navigate(`/post/${post.id}`);
    }, 1500);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-20 animate-in fade-in slide-in-from-top-6 duration-700">
      <header className="mb-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="text-[#137fec] font-black tracking-[0.2em] uppercase text-[10px] mb-3">Backend Integrated Editor</div>
          <h1 className="text-4xl lg:text-5xl font-[900] text-[#1e293b] tracking-tight">Draft New Story.</h1>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white/60 backdrop-blur-xl rounded-[3rem] shadow-[0_48px_96px_-24px_rgba(0,0,0,0.08)] border border-white overflow-hidden">
            <form onSubmit={handleSubmit} className="p-10 lg:p-14 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[14px] font-black text-slate-700 uppercase tracking-wider">Post Title</label>
                  <input 
                    required
                    className="w-full px-6 py-4 rounded-2xl border-white bg-white/70 backdrop-blur-md focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all text-lg font-bold outline-none"
                    placeholder="Enter title..."
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[14px] font-black text-slate-700 uppercase tracking-wider">Author Name</label>
                  <input 
                    required
                    className="w-full px-6 py-4 rounded-2xl border-white bg-white/70 backdrop-blur-md focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all text-lg font-bold outline-none"
                    placeholder="Your name..."
                    value={authorName}
                    onChange={e => setAuthorName(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[14px] font-black text-slate-700 uppercase tracking-wider">Category</label>
                  <select 
                    className="w-full px-6 py-4 rounded-2xl border-white bg-white/70 backdrop-blur-md focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all text-base font-bold outline-none appearance-none"
                    value={category}
                    onChange={e => setCategory(e.target.value as PostCategory)}
                  >
                    {Object.values(PostCategory).map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-[14px] font-black text-slate-700 uppercase tracking-wider">Header URL</label>
                  <input 
                    className="w-full px-6 py-4 rounded-2xl border-white bg-white/70 backdrop-blur-md focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all text-base font-bold outline-none"
                    placeholder="https://..."
                    type="url"
                    value={imageUrl}
                    onChange={e => setImageUrl(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-[14px] font-black text-slate-700 uppercase tracking-wider">Content</label>
                  <button type="button" onClick={handleAISummarize} disabled={isProcessing || !content} className="text-primary font-black text-xs uppercase tracking-widest hover:underline flex items-center gap-1">
                    <span className="material-icons text-sm">auto_awesome</span>
                    Analyze Content
                  </button>
                </div>
                <textarea 
                  required
                  className="w-full px-8 py-8 rounded-[2rem] border-white bg-white/70 backdrop-blur-md focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all resize-none min-h-[400px] text-lg font-medium outline-none shadow-sm"
                  placeholder="Start typing your blog post..."
                  value={content}
                  onChange={e => setContent(e.target.value)}
                />
              </div>

              <div className="pt-8 border-t border-slate-100 flex justify-end">
                <button 
                  type="submit" 
                  disabled={isPublishing}
                  className="bg-[#137fec] text-white px-12 py-4.5 rounded-2xl font-black text-base shadow-xl flex items-center gap-3 disabled:opacity-50"
                >
                  {isPublishing ? 'Publishing...' : 'Publish to Backend'}
                  <span className="material-icons">cloud_upload</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white/70 backdrop-blur-md rounded-[2.5rem] p-8 border border-white shadow-lg">
            <h3 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2">
              <span className="material-icons text-primary">search</span>
              Topic Research
            </h3>
            <p className="text-slate-500 text-sm font-medium mb-6">
              Use Gemini Search Grounding to find current trends and facts based on your title.
            </p>
            <button 
              onClick={handleResearch}
              disabled={isProcessing}
              className="w-full py-4 rounded-xl bg-white border border-primary text-primary font-black text-xs uppercase tracking-widest hover:bg-primary hover:text-white transition-all shadow-sm flex items-center justify-center gap-2"
            >
              {isProcessing ? 'Searching...' : 'Perform AI Research'}
            </button>
            {researchData && (
              <div className="mt-8 p-6 bg-blue-50/50 rounded-2xl border border-blue-100 text-slate-700 text-sm whitespace-pre-wrap leading-relaxed max-h-96 overflow-y-auto custom-scrollbar">
                {researchData}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
