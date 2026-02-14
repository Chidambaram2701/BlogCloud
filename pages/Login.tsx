
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [loginForm, setLoginForm] = useState({ identifier: '', password: '', rememberMe: false });
  const [registerForm, setRegisterForm] = useState({ firstName: '', lastName: '', username: '', email: '', password: '' });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Logging in...', loginForm);
    navigate('/');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Registering...', registerForm);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fdfbf2]">
      {/* Yellow Header */}
      <header className="bg-[#ffcc33] py-20 px-4 text-center">
        <h1 className="text-5xl font-extrabold text-slate-900 mb-6">My Account</h1>
        <p className="max-w-xl mx-auto text-slate-800 text-sm font-medium leading-relaxed">
          Welcome to your personal command center! Here you can manage all your details,
          update payment methods, and snag more awesome services or products.
        </p>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 relative">
          
          {/* Vertical Divider (Desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px border-l border-dashed border-slate-300 -translate-x-1/2"></div>

          {/* Login Section */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Login</h2>
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[13px] font-bold text-slate-700">
                  Username or email address <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text"
                  required
                  className="w-full px-3 py-2 bg-white border border-slate-300 focus:border-slate-900 outline-none transition-all text-sm"
                  value={loginForm.identifier}
                  onChange={e => setLoginForm({...loginForm, identifier: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[13px] font-bold text-slate-700">
                  Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input 
                    type="password"
                    required
                    className="w-full px-3 py-2 bg-white border border-slate-300 focus:border-slate-900 outline-none transition-all text-sm pr-10"
                    value={loginForm.password}
                    onChange={e => setLoginForm({...loginForm, password: e.target.value})}
                  />
                  <span className="material-icons-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm cursor-pointer">visibility</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input 
                  type="checkbox" 
                  id="remember" 
                  className="w-4 h-4 rounded border-slate-300 text-[#4214ce] focus:ring-[#4214ce]"
                  checked={loginForm.rememberMe}
                  onChange={e => setLoginForm({...loginForm, rememberMe: e.target.checked})}
                />
                <label htmlFor="remember" className="text-[13px] font-bold text-slate-700">Remember me</label>
              </div>

              <button 
                type="submit"
                className="bg-[#4214ce] text-white px-8 py-2.5 rounded text-sm font-bold hover:bg-[#3510a8] transition-colors"
              >
                Log in
              </button>

              <div className="pt-2">
                <a href="#" className="text-[13px] font-bold text-slate-900 underline hover:text-[#4214ce] transition-colors">
                  Lost your password?
                </a>
              </div>
            </form>
          </section>

          {/* Register Section */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Register</h2>
            <form onSubmit={handleRegister} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[13px] font-bold text-slate-700">
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <input 
                    type="text"
                    required
                    className="w-full px-3 py-2 bg-white border border-slate-300 focus:border-slate-900 outline-none transition-all text-sm"
                    value={registerForm.firstName}
                    onChange={e => setRegisterForm({...registerForm, firstName: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[13px] font-bold text-slate-700">
                    Last Name <span className="text-red-500">*</span>
                  </label>
                  <input 
                    type="text"
                    required
                    className="w-full px-3 py-2 bg-white border border-slate-300 focus:border-slate-900 outline-none transition-all text-sm"
                    value={registerForm.lastName}
                    onChange={e => setRegisterForm({...registerForm, lastName: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[13px] font-bold text-slate-700">
                  Username <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text"
                  required
                  className="w-full px-3 py-2 bg-white border border-slate-300 border-red-400 focus:border-red-500 outline-none transition-all text-sm"
                  value={registerForm.username}
                  onChange={e => setRegisterForm({...registerForm, username: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[13px] font-bold text-slate-700">
                  Email address <span className="text-red-500">*</span>
                </label>
                <input 
                  type="email"
                  required
                  className="w-full px-3 py-2 bg-white border border-slate-300 focus:border-slate-900 outline-none transition-all text-sm"
                  value={registerForm.email}
                  onChange={e => setRegisterForm({...registerForm, email: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[13px] font-bold text-slate-700">
                  Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input 
                    type="password"
                    required
                    className="w-full px-3 py-2 bg-white border border-slate-300 focus:border-slate-900 outline-none transition-all text-sm pr-10"
                    value={registerForm.password}
                    onChange={e => setRegisterForm({...registerForm, password: e.target.value})}
                  />
                  <span className="material-icons-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm cursor-pointer">visibility</span>
                </div>
              </div>

              <div className="text-[13px] text-slate-700 leading-relaxed font-medium">
                Your personal data will be used to support your experience
                throughout this website, to manage access to your account, and
                for other purposes described in our <a href="#" className="underline font-bold text-slate-900">privacy policy</a>.
              </div>

              <button 
                type="submit"
                className="bg-[#4214ce] text-white px-8 py-2.5 rounded text-sm font-bold hover:bg-[#3510a8] transition-colors"
              >
                Register
              </button>
            </form>
          </section>
        </div>
      </main>

      {/* Dark Footer */}
      <footer className="bg-black py-20 px-4 text-center text-white mt-auto">
        <h3 className="text-4xl font-extrabold mb-4">Got questions? Lets chat.</h3>
        <p className="text-slate-400 text-sm font-medium mb-10 max-w-2xl mx-auto">
          See how euhost can give your website a fresh boost and take it to the next level
        </p>
        <button className="bg-[#ff7ac5] hover:bg-[#ff61b8] text-slate-900 font-bold px-8 py-3 rounded-md transition-colors text-sm">
          Contact us
        </button>
      </footer>
    </div>
  );
};

export default Login;
