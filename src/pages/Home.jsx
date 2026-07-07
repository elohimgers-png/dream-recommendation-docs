import { Link } from 'react-router-dom'
import { ArrowRight, Zap, Brain, BarChart3, Sparkles } from 'lucide-react'

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="section pt-24 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 blur-3xl"></div>
        <div className="container-custom relative z-10 text-center">
          <div className="mb-6 inline-block">
            <span className="px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-semibold">
              ✨ AI-Powered Dream Analysis
            </span>
          </div>
          <h1 className="mb-6 text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Dream Recommendation System
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Build intelligent dream recommendation engines with similarity scoring, LLM analysis, and personalized insights for dream journaling applications.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/quick-start" className="btn-primary flex items-center justify-center gap-2">
              Get Started <ArrowRight size={20} />
            </Link>
            <Link to="/features" className="btn-secondary flex items-center justify-center gap-2">
              Explore Features
            </Link>
          </div>
          <div className="text-sm text-slate-400">
            Trusted by dream journaling applications worldwide
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="section bg-slate-800/30 border-y border-slate-700">
        <div className="container-custom">
          <h2 className="text-center mb-12">Core Capabilities</h2>
          <div className="feature-grid">
            <div className="card">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <Brain className="text-primary" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Smart Similarity</h3>
              <p className="text-slate-400">Calculates dream similarity using mood (30%), symbols (40%), narrative (20%), and recency (10%) for accurate recommendations.</p>
            </div>

            <div className="card">
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4">
                <Sparkles className="text-secondary" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">AI Analysis</h3>
              <p className="text-slate-400">LLM-powered dream interpretation providing psychological insights, emotional themes, symbol meanings, and coping strategies.</p>
            </div>

            <div className="card">
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                <Zap className="text-accent" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Performance Cache</h3>
              <p className="text-slate-400">In-memory caching with 5-minute TTL, LRU eviction, and automatic cleanup for lightning-fast recommendations.</p>
            </div>

            <div className="card">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="text-primary" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Analytics</h3>
              <p className="text-slate-400">Track engagement metrics, performance trends, and accuracy scores with detailed improvement area identification.</p>
            </div>

            <div className="card">
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4">
                <Brain className="text-secondary" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Dream Comparison</h3>
              <p className="text-slate-400">Side-by-side comparison showing symbol overlaps, mood differences, and narrative similarities for pattern recognition.</p>
            </div>

            <div className="card">
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                <Zap className="text-accent" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">PDF Export</h3>
              <p className="text-slate-400">Generate professional reports with AI insights, symbol meanings, and actionable suggestions for sharing or archival.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section">
        <div className="container-custom">
          <h2 className="text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            {[
              { step: 1, title: 'User Dream Entry', desc: 'User logs a new dream with mood, symbols, and description' },
              { step: 2, title: 'Similarity Analysis', desc: 'Algorithm calculates scores against past dreams' },
              { step: 3, title: 'AI Interpretation', desc: 'LLM generates psychological insights and meanings' },
              { step: 4, title: 'Display Results', desc: 'Present recommendations with analytics to user' }
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="card h-full">
                  <div className="w-10 h-10 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mb-4 text-white font-bold">
                    {item.step}
                  </div>
                  <h4 className="font-semibold mb-2">{item.title}</h4>
                  <p className="text-sm text-slate-400">{item.desc}</p>
                </div>
                {item.step < 4 && (
                  <div className="hidden md:flex absolute -right-2 top-1/2 transform -translate-y-1/2 z-10">
                    <ArrowRight className="text-primary/50" size={24} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-gradient-to-r from-primary/10 to-secondary/10 border-y border-slate-700">
        <div className="container-custom text-center">
          <h2 className="mb-6">Ready to Build?</h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Follow our comprehensive quick start guide to integrate the Dream Recommendation System into your application in minutes.
          </p>
          <Link to="/quick-start" className="btn-primary inline-flex items-center gap-2">
            Start Building <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  )
}
