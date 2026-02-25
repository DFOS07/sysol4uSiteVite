import React, { useState } from 'react';
import { Code2, Laptop, Rocket, Mail, CheckCircle2, Terminal, ArrowRight, Github, Twitter, Linkedin } from 'lucide-react';

export function App() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-xl tracking-tight">
            <Terminal className="h-6 w-6" />
            <span>DevCraft</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
            <a href="#services" className="hover:text-indigo-600 transition-colors">Services</a>
            <a href="#about" className="hover:text-indigo-600 transition-colors">About</a>
            <a href="#subscribe" className="hover:text-indigo-600 transition-colors">Newsletter</a>
          </div>
          <a
            href="#subscribe"
            className="hidden md:inline-flex items-center justify-center h-9 px-4 rounded-full bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors"
          >
            Get in touch
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 max-w-4xl mx-auto leading-tight">
            We build <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500">software</span> that scales
          </h1>
          <p className="mt-6 text-xl text-slate-600 max-w-2xl mx-auto">
            From modern web applications to complex distributed systems. We are a team of expert engineers dedicated to bringing your ideas to life.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#subscribe"
              className="inline-flex h-12 items-center justify-center px-8 rounded-full bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors w-full sm:w-auto"
            >
              Start a project
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
            <a
              href="#services"
              className="inline-flex h-12 items-center justify-center px-8 rounded-full bg-white text-slate-700 font-medium border border-slate-200 hover:bg-slate-50 transition-colors w-full sm:w-auto"
            >
              Explore our services
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight">Our Expertise</h2>
            <p className="mt-4 text-slate-600">Everything you need to build a successful digital product.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 mb-6">
                <Laptop className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Web Development</h3>
              <p className="text-slate-600 leading-relaxed">
                Fast, responsive, and accessible web applications built with React, Next.js, and modern CSS frameworks.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center text-cyan-600 mb-6">
                <Code2 className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Backend Systems</h3>
              <p className="text-slate-600 leading-relaxed">
                Robust APIs and microservices using Node.js, Python, Go, and scalable cloud infrastructure.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center text-violet-600 mb-6">
                <Rocket className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">DevOps & Cloud</h3>
              <p className="text-slate-600 leading-relaxed">
                Automated CI/CD pipelines, containerization with Docker & Kubernetes, and AWS/GCP deployments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter / Subscription Section */}
      <section id="subscribe" className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-900">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 to-slate-900"></div>
        </div>
        <div className="max-w-3xl mx-auto relative z-10 text-center text-white">
          <Mail className="h-12 w-12 mx-auto text-indigo-400 mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Subscribe to our newsletter</h2>
          <p className="text-slate-300 text-lg mb-8">
            Get the latest insights on software development, engineering best practices, and industry news delivered right to your inbox.
          </p>
          
          <form onSubmit={handleSubscribe} className="max-w-md mx-auto">
            <div className="relative flex items-center">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full h-14 pl-6 pr-32 rounded-full bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all backdrop-blur-sm"
              />
              <button
                type="submit"
                className="absolute right-2 h-10 px-6 rounded-full bg-indigo-500 text-white font-medium hover:bg-indigo-600 transition-colors"
              >
                Subscribe
              </button>
            </div>
            
            {isSubscribed && (
              <div className="mt-4 inline-flex items-center gap-2 text-emerald-400 bg-emerald-400/10 px-4 py-2 rounded-full text-sm font-medium animate-in fade-in slide-in-from-bottom-2">
                <CheckCircle2 className="h-4 w-4" />
                Thanks for subscribing!
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-white font-bold text-xl tracking-tight">
            <Terminal className="h-6 w-6" />
            <span>DevCraft</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors"><Twitter className="h-5 w-5" /></a>
            <a href="#" className="hover:text-white transition-colors"><Github className="h-5 w-5" /></a>
            <a href="#" className="hover:text-white transition-colors"><Linkedin className="h-5 w-5" /></a>
          </div>
          <p className="text-sm">
            © {new Date().getFullYear()} DevCraft Software. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
