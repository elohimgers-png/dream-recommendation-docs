import { AlertCircle, CheckCircle2 } from 'lucide-react'

export default function Troubleshooting() {
  const issues = [
    {
      title: 'Recommendations Not Appearing',
      solutions: [
        'Verify database has dreams with matching mood/symbols',
        'Check minimum score threshold (default 30)',
        'Clear cache: recommendationCache.invalidateUser(userId)',
        'Verify LLM API is accessible'
      ]
    },
    {
      title: 'Low Recommendation Scores',
      solutions: [
        'Adjust weight distribution (increase symbols weight to 50%)',
        'Customize mood relationships for your use case',
        'Reduce minimum score threshold to 20',
        'Add more dreams to database'
      ]
    },
    {
      title: 'Performance Issues',
      solutions: [
        'Enable caching (check recommendationCache is active)',
        'Increase cache TTL from 5 to 10 minutes',
        'Add database indexes',
        'Process recommendations in batches'
      ]
    },
    {
      title: 'AI Analysis Not Working',
      solutions: [
        'Verify LLM API key is configured',
        'Check network connectivity to LLM service',
        'Review error logs for API responses',
        'Ensure dream input has all required fields'
      ]
    },
    {
      title: 'Database Migration Errors',
      solutions: [
        'Run pnpm db:push to apply migrations',
        'Check database connection string',
        'Verify database user has proper permissions',
        'Review migration logs for specific errors'
      ]
    },
    {
      title: 'Cache Memory Issues',
      solutions: [
        'Reduce cache TTL to free memory faster',
        'Lower MAX_CACHE_SIZE from 1000 to 500',
        'Monitor cache statistics regularly',
        'Implement cache cleanup on application startup'
      ]
    }
  ]

  return (
    <div className="section">
      <div className="container-custom">
        <h1 className="mb-4">Troubleshooting Guide</h1>
        <p className="text-xl text-slate-400 mb-12">
          Solutions for common issues and problems
        </p>

        <div className="space-y-6">
          {issues.map((issue, idx) => (
            <div key={idx} className="card">
              <div className="flex items-start gap-3 mb-4">
                <AlertCircle className="text-accent mt-1 flex-shrink-0" size={24} />
                <h2 className="mt-0">{issue.title}</h2>
              </div>
              <div className="space-y-2">
                {issue.solutions.map((solution, sidx) => (
                  <div key={sidx} className="flex items-start gap-3 ml-9">
                    <CheckCircle2 className="text-primary mt-1 flex-shrink-0" size={18} />
                    <p className="text-slate-400">{solution}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="card mt-8 bg-blue-900/20 border-blue-700">
          <h3 className="text-blue-300 mb-2">💡 Need More Help?</h3>
          <p className="text-blue-200 text-sm">
            Check the implementation guide in the skill's references/implementation_guide.md for detailed troubleshooting steps and advanced configuration options.
          </p>
        </div>

        <div className="card mt-6 bg-green-900/20 border-green-700">
          <h3 className="text-green-300 mb-2">✅ Best Practices</h3>
          <ul className="text-green-200 text-sm space-y-2">
            <li>• Monitor cache hit rates regularly</li>
            <li>• Keep database indexes up to date</li>
            <li>• Test with various dream inputs</li>
            <li>• Review recommendation accuracy metrics</li>
            <li>• Adjust weights based on user feedback</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
