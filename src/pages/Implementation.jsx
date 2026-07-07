export default function Implementation() {
  return (
    <div className="section">
      <div className="container-custom">
        <h1 className="mb-4">Implementation Guide</h1>
        <p className="text-xl text-slate-400 mb-12">
          Detailed step-by-step guide for implementing the Dream Recommendation System
        </p>

        <div className="card">
          <h2>Architecture Overview</h2>
          <p className="text-slate-400 mt-4">
            The Dream Recommendation System consists of five main components:
          </p>
          <ol className="list-decimal list-inside space-y-2 text-slate-400 mt-4">
            <li>Database Layer - Stores dreams, recommendations, and analytics</li>
            <li>Recommendation Engine - Calculates similarity scores</li>
            <li>AI Analysis Service - Generates interpretations</li>
            <li>Caching Layer - Optimizes performance</li>
            <li>Frontend Components - Displays results to users</li>
          </ol>
        </div>

        <div className="card mt-8">
          <h2>Data Flow</h2>
          <p className="text-slate-400 mt-4">
            User Dream Entry → Recommendation Engine → AI Analysis → Cache Results → Display to User
          </p>
        </div>

        <div className="card mt-8">
          <h2>Configuration & Tuning</h2>
          <div className="mt-4 space-y-4">
            <div>
              <h3 className="text-lg font-semibold mb-2">Recommendation Weights</h3>
              <p className="text-slate-400">Adjust the weight distribution to focus on specific factors</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Cache TTL</h3>
              <p className="text-slate-400">Modify cache expiration time based on your needs</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Minimum Score Threshold</h3>
              <p className="text-slate-400">Filter recommendations by minimum relevance score</p>
            </div>
          </div>
        </div>

        <div className="card mt-8 bg-blue-900/20 border-blue-700">
          <p className="text-blue-300">
            📚 For the complete implementation guide with code examples and troubleshooting, see the skill's references/implementation_guide.md file
          </p>
        </div>
      </div>
    </div>
  )
}
