
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <span className="material-icons text-white">cloud</span>
            </div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900 uppercase">
              Cloud<span className="text-primary">Blog</span>
            </span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className={`font-medium transition-colors ${isActive('/') ? 'text-primary font-bold' : 'text-slate-600 hover:text-primary'}`}>Home</Link>
            <Link to="/blogs" className={`font-medium transition-colors ${isActive('/blogs') ? 'text-primary font-bold' : 'text-slate-600 hover:text-primary'}`}>Blogs</Link>
            <Link to="/create" className={`font-medium transition-colors ${isActive('/create') ? 'text-primary font-bold' : 'text-slate-600 hover:text-primary'}`}>Create Blog</Link>
            <Link to="/about" className={`font-medium transition-colors ${isActive('/about') ? 'text-primary font-bold' : 'text-slate-600 hover:text-primary'}`}>About</Link>
          </div>

          <div className="flex items-center gap-4">
            <Link 
              to="/login" 
              className="px-5 py-2.5 text-slate-700 font-medium hover:text-primary transition-colors"
            >
              Log In
            </Link>
            <Link 
              to="/register" 
              className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-lg font-semibold transition-all shadow-lg shadow-primary/20"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
