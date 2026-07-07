import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { Menu, X, Github, Mail, ExternalLink } from 'lucide-react'
import { useState } from 'react'
import Home from './pages/Home'
import Features from './pages/Features'
import QuickStart from './pages/QuickStart'
import Implementation from './pages/Implementation'
import APIReference from './pages/APIReference'
import Troubleshooting from './pages/Troubleshooting'
import Contact from './pages/Contact'

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur border-b border-slate-700">
        <div className="container-custom px-4 md:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">DR</span>
              </div>
              <span className="hidden sm:inline font-bold text-lg text-white">Dream Recommendations</span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-1">
              <Link to="/" className={`nav-link ${isActive('/') ? 'bg-primary/20 text-primary' : ''}`}>Home</Link>
              <Link to="/features" className={`nav-link ${isActive('/features') ? 'bg-primary/20 text-primary' : ''}`}>Features</Link>
              <Link to="/quick-start" className={`nav-link ${isActive('/quick-start') ? 'bg-primary/20 text-primary' : ''}`}>Quick Start</Link>
              <Link to="/implementation" className={`nav-link ${isActive('/implementation') ? 'bg-primary/20 text-primary' : ''}`}>Implementation</Link>
              <Link to="/api" className={`nav-link ${isActive('/api') ? 'bg-primary/20 text-primary' : ''}`}>API</Link>
              <Link to="/troubleshooting" className={`nav-link ${isActive('/troubleshooting') ? 'bg-primary/20 text-primary' : ''}`}>Help</Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-slate-700 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 space-y-2 pb-4">
              <Link to="/" className="block nav-link">Home</Link>
              <Link to="/features" className="block nav-link">Features</Link>
              <Link to="/quick-start" className="block nav-link">Quick Start</Link>
              <Link to="/implementation" className="block nav-link">Implementation</Link>
              <Link to="/api" className="block nav-link">API</Link>
              <Link to="/troubleshooting" className="block nav-link">Help</Link>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/quick-start" element={<QuickStart />} />
          <Route path="/implementation" element={<Implementation />} />
          <Route path="/api" element={<APIReference />} />
          <Route path="/troubleshooting" element={<Troubleshooting />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900/50 border-t border-slate-700 mt-16">
        <div className="container-custom px-4 md:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-bold mb-4 text-white">Dream Recommendations</h3>
              <p className="text-slate-400 text-sm">AI-powered dream recommendation system for journaling applications.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-slate-200">Documentation</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link to="/features" className="hover:text-primary transition">Features</Link></li>
                <li><Link to="/quick-start" className="hover:text-primary transition">Quick Start</Link></li>
                <li><Link to="/implementation" className="hover:text-primary transition">Implementation</Link></li>
                <li><Link to="/api" className="hover:text-primary transition">API Reference</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-slate-200">Resources</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link to="/troubleshooting" className="hover:text-primary transition">Troubleshooting</Link></li>
                <li><a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition flex items-center gap-1">GitHub <ExternalLink size={14} /></a></li>
                <li><Link to="/contact" className="hover:text-primary transition">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-slate-200">Contact</h4>
              <p className="text-sm text-slate-400 mb-2">Eng. Dr. Gerson Japhet Fumbuka</p>
              <a href="mailto:gfumbuka@eacthinktank.org" className="text-primary hover:text-secondary transition flex items-center gap-1 text-sm">
                <Mail size={16} /> Email
              </a>
            </div>
          </div>
          <div className="border-t border-slate-700 pt-8 text-center text-slate-500 text-sm">
            <p>&copy; 2024 Dream Recommendation System. Built with React, Tailwind CSS, and Manus.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
