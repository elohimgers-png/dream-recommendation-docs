import { CheckCircle2, Code2, Database, Zap } from 'lucide-react'

export default function Features() {
  return (
    <div className="section">
      <div className="container-custom">
        <h1 className="mb-4">Features</h1>
        <p className="text-xl text-slate-400 mb-12">
          Comprehensive toolkit for building intelligent dream recommendation systems
        </p>

        {/* Recommendation Algorithm */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <Code2 className="text-primary" size={32} />
            <h2>Recommendation Algorithm</h2>
          </div>
          <div className="card mb-6">
            <p className="text-slate-300 mb-4">
              Calculates dream similarity using a weighted combination of four factors:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 size={20} className="text-primary" />
                  <span className="font-semibold">Mood Matching (30%)</span>
                </div>
                <p className="text-sm text-slate-400">Exact match (100) or related moods (60-80)</p>
              </div>
              <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 size={20} className="text-secondary" />
                  <span className="font-semibold">Symbol Overlap (40%)</span>
                </div>
                <p className="text-sm text-slate-400">Jaccard similarity on symbol sets</p>
              </div>
              <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 size={20} className="text-accent" />
                  <span className="font-semibold">Narrative Similarity (20%)</span>
                </div>
                <p className="text-sm text-slate-400">Word overlap in descriptions</p>
              </div>
              <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 size={20} className="text-primary" />
                  <span className="font-semibold">Recency Boost (10%)</span>
                </div>
                <p className="text-sm text-slate-400">Max 30 points for recent dreams</p>
              </div>
            </div>
            <div className="mt-4 p-4 bg-slate-900/50 rounded-lg border border-slate-700">
              <p className="text-sm"><span className="font-semibold">Result:</span> Relevance score 0-100 with minimum threshold of 30</p>
            </div>
          </div>
        </div>

        {/* AI Dream Analysis */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <Zap className="text-secondary" size={32} />
            <h2>AI Dream Analysis</h2>
          </div>
          <div className="card">
            <p className="text-slate-300 mb-4">
              LLM-powered analysis provides comprehensive dream interpretation:
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle2 size={20} className="text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-semibold">Psychological Interpretation</span>
                  <p className="text-sm text-slate-400">Deep analysis of dream content and symbolism</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 size={20} className="text-secondary mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-semibold">Emotional Themes</span>
                  <p className="text-sm text-slate-400">Identification of recurring emotional patterns</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 size={20} className="text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-semibold">Symbol Meanings</span>
                  <p className="text-sm text-slate-400">Cultural and psychological context for symbols</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 size={20} className="text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-semibold">Coping Strategies</span>
                  <p className="text-sm text-slate-400">Actionable suggestions for difficult dreams</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Performance Caching */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <Zap className="text-accent" size={32} />
            <h2>Performance Caching</h2>
          </div>
          <div className="card">
            <p className="text-slate-300 mb-4">
              In-memory caching system optimizes performance:
            </p>
            <div className="space-y-2 text-sm">
              <p><span className="font-semibold">5-minute TTL</span> - Configurable expiration time</p>
              <p><span className="font-semibold">LRU Eviction</span> - Automatic cleanup at 1000 entries</p>
              <p><span className="font-semibold">Auto Cleanup</span> - Runs every minute to free memory</p>
              <p><span className="font-semibold">Cache Statistics</span> - Track hit rate and performance</p>
            </div>
          </div>
        </div>

        {/* Frontend Components */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <Database className="text-primary" size={32} />
            <h2>Frontend Components</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="mb-3">RecommendationCard</h3>
              <p className="text-slate-400 text-sm mb-3">Display individual recommendations with AI insights, symbol meanings, and star ratings</p>
              <ul className="text-sm text-slate-400 space-y-1">
                <li>• Tabbed interface (overview, analysis, insights)</li>
                <li>• Relevance score visualization</li>
                <li>• 1-5 star rating system</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="mb-3">RecommendationAnalytics</h3>
              <p className="text-slate-400 text-sm mb-3">Show engagement metrics and performance trends</p>
              <ul className="text-sm text-slate-400 space-y-1">
                <li>• Engagement metrics (views, likes, shares)</li>
                <li>• Performance trends (7/30/90 days)</li>
                <li>• Accuracy tracking</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="mb-3">DreamComparison</h3>
              <p className="text-slate-400 text-sm mb-3">Side-by-side dream analysis with match metrics</p>
              <ul className="text-sm text-slate-400 space-y-1">
                <li>• Symbol overlap analysis</li>
                <li>• Mood comparison</li>
                <li>• Narrative similarity scoring</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="mb-3">DreamTimeline</h3>
              <p className="text-slate-400 text-sm mb-3">Interactive chronological dream visualization</p>
              <ul className="text-sm text-slate-400 space-y-1">
                <li>• Week/month/year views</li>
                <li>• Mood indicators and emojis</li>
                <li>• Symbol clouds</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Database Schema */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Database className="text-secondary" size={32} />
            <h2>Database Schema</h2>
          </div>
          <div className="card">
            <p className="text-slate-300 mb-4">
              Comprehensive schema supporting all recommendation features:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-semibold text-slate-200 mb-2">Core Tables</p>
                <ul className="text-slate-400 space-y-1">
                  <li>• dreams</li>
                  <li>• dreamRecommendations</li>
                  <li>• dreamAnalysis</li>
                  <li>• recommendationInteractions</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-slate-200 mb-2">Analytics Tables</p>
                <ul className="text-slate-400 space-y-1">
                  <li>• symbolFrequency</li>
                  <li>• moodPatterns</li>
                  <li>• recommendationMetrics</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
