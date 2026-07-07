export default function APIReference() {
  return (
    <div className="section">
      <div className="container-custom">
        <h1 className="mb-4">API Reference</h1>
        <p className="text-xl text-slate-400 mb-12">
          Complete reference for all tRPC procedures and backend services
        </p>

        <div className="card mb-8">
          <h2>Query Procedures</h2>
          <div className="mt-6 space-y-4">
            <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
              <h3 className="font-mono text-primary">getRecommendations</h3>
              <p className="text-sm text-slate-400 mt-2">Get recommendations for current dream</p>
              <pre className="mt-2 text-xs bg-slate-800 p-2 rounded overflow-x-auto">
{`Input: {
  currentMood: string
  currentSymbols: string[]
  currentThemes: string[]
}

Output: RecommendationScore[]`}
              </pre>
            </div>

            <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
              <h3 className="font-mono text-primary">getTrendingSymbols</h3>
              <p className="text-sm text-slate-400 mt-2">Get trending symbols for time period</p>
              <pre className="mt-2 text-xs bg-slate-800 p-2 rounded overflow-x-auto">
{`Input: { days: number }

Output: SymbolTrend[]`}
              </pre>
            </div>

            <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
              <h3 className="font-mono text-primary">analyzeDream</h3>
              <p className="text-sm text-slate-400 mt-2">Get AI analysis for a dream</p>
              <pre className="mt-2 text-xs bg-slate-800 p-2 rounded overflow-x-auto">
{`Input: {
  title: string
  description: string
  mood: string
  symbols: string[]
}

Output: DreamAnalysis`}
              </pre>
            </div>

            <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
              <h3 className="font-mono text-primary">getEngagementMetrics</h3>
              <p className="text-sm text-slate-400 mt-2">Get recommendation engagement metrics</p>
              <pre className="mt-2 text-xs bg-slate-800 p-2 rounded overflow-x-auto">
{`Output: {
  totalRecommendations: number
  totalViews: number
  totalLikes: number
  averageRating: number
  accuracyScore: number
}`}
              </pre>
            </div>
          </div>
        </div>

        <div className="card mb-8">
          <h2>Mutation Procedures</h2>
          <div className="mt-6 space-y-4">
            <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
              <h3 className="font-mono text-secondary">trackInteraction</h3>
              <p className="text-sm text-slate-400 mt-2">Track user interaction with recommendation</p>
              <pre className="mt-2 text-xs bg-slate-800 p-2 rounded overflow-x-auto">
{`Input: {
  recommendationId: number
  action: 'view' | 'like' | 'share' | 'dismiss'
}`}
              </pre>
            </div>

            <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
              <h3 className="font-mono text-secondary">rateRecommendation</h3>
              <p className="text-sm text-slate-400 mt-2">Rate a recommendation</p>
              <pre className="mt-2 text-xs bg-slate-800 p-2 rounded overflow-x-auto">
{`Input: {
  recommendationId: number
  rating: number (1-5)
  feedback: string
}`}
              </pre>
            </div>

            <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
              <h3 className="font-mono text-secondary">exportPdf</h3>
              <p className="text-sm text-slate-400 mt-2">Generate PDF report</p>
              <pre className="mt-2 text-xs bg-slate-800 p-2 rounded overflow-x-auto">
{`Input: { currentDreamId: number }

Output: { url: string, key: string }`}
              </pre>
            </div>
          </div>
        </div>

        <div className="card">
          <h2>Data Types</h2>
          <div className="mt-4 space-y-3 text-sm text-slate-400">
            <p><span className="font-mono text-primary">RecommendationScore</span> - Recommendation with relevance metrics</p>
            <p><span className="font-mono text-primary">DreamAnalysis</span> - AI-generated dream interpretation</p>
            <p><span className="font-mono text-primary">SymbolTrend</span> - Symbol frequency and trends</p>
            <p><span className="font-mono text-primary">Metrics</span> - Engagement and performance metrics</p>
          </div>
        </div>
      </div>
    </div>
  )
}
