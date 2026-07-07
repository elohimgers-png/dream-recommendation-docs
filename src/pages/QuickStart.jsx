import { CheckCircle2, Code2, Database, Zap } from 'lucide-react'

const CodeBlock = ({ language, code }) => (
  <div className="code-block mb-4">
    <div className="code-block-header">{language}</div>
    <div className="code-block-content">
      <code className="text-sm">{code}</code>
    </div>
  </div>
)

export default function QuickStart() {
  return (
    <div className="section">
      <div className="container-custom">
        <h1 className="mb-4">Quick Start Guide</h1>
        <p className="text-xl text-slate-400 mb-12">
          Get the Dream Recommendation System up and running in 8 simple steps
        </p>

        {/* Step 1 */}
        <div className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-10 h-10 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
              1
            </div>
            <div className="flex-1">
              <h2 className="mt-0">Database Setup</h2>
              <p className="text-slate-400 mt-2">
                Copy the schema from the skill templates to your drizzle/schema.ts file
              </p>
            </div>
          </div>
          <div className="card">
            <CodeBlock language="bash" code="pnpm db:push" />
            <p className="text-sm text-slate-400">Run this command to apply the migrations</p>
          </div>
        </div>

        {/* Step 2 */}
        <div className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-10 h-10 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
              2
            </div>
            <div className="flex-1">
              <h2 className="mt-0">Implement Algorithm</h2>
              <p className="text-slate-400 mt-2">
                Copy the recommendation algorithm to your project
              </p>
            </div>
          </div>
          <div className="card">
            <CodeBlock language="typescript" code={`import { 
  calculateMoodMatch,
  calculateSymbolMatch,
  calculateRecommendationScore,
  getTopRecommendations
} from './scripts/recommendation_algorithm'`} />
          </div>
        </div>

        {/* Step 3 */}
        <div className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-10 h-10 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
              3
            </div>
            <div className="flex-1">
              <h2 className="mt-0">Create Backend Services</h2>
              <p className="text-slate-400 mt-2">
                Implement three main services for recommendations, AI analysis, and feedback
              </p>
            </div>
          </div>
          <div className="card space-y-4">
            <div>
              <h4 className="font-semibold text-slate-200 mb-2">A. Dream Recommendation Service</h4>
              <CodeBlock language="typescript" code={`async function getDreamRecommendations(
  userId: number,
  currentMood: string,
  currentSymbols: string[],
  currentThemes: string[]
): Promise<RecommendationScore[]>`} />
            </div>
            <div>
              <h4 className="font-semibold text-slate-200 mb-2">B. AI Dream Analysis Service</h4>
              <CodeBlock language="typescript" code={`async function analyzeDreamWithAI(
  title: string,
  description: string,
  mood: string,
  symbols: string[]
): Promise<DreamAnalysis>`} />
            </div>
            <div>
              <h4 className="font-semibold text-slate-200 mb-2">C. Recommendation Feedback Service</h4>
              <CodeBlock language="typescript" code={`async function rateRecommendation(
  userId: number,
  recommendationId: number,
  rating: number,
  feedback: string
): Promise<void>`} />
            </div>
          </div>
        </div>

        {/* Step 4 */}
        <div className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-10 h-10 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
              4
            </div>
            <div className="flex-1">
              <h2 className="mt-0">Wire tRPC Procedures</h2>
              <p className="text-slate-400 mt-2">
                Create protected procedures for queries and mutations
              </p>
            </div>
          </div>
          <div className="card">
            <CodeBlock language="typescript" code={`// Queries
export const dreamRecommendationsRouter = router({
  getRecommendations: protectedProcedure
    .input(z.object({
      currentMood: z.string(),
      currentSymbols: z.array(z.string()),
      currentThemes: z.array(z.string())
    }))
    .query(async ({ ctx, input }) => {
      return getDreamRecommendations(
        ctx.user.id,
        input.currentMood,
        input.currentSymbols,
        input.currentThemes
      )
    }),
  
  // Add more queries...
})`} />
          </div>
        </div>

        {/* Step 5 */}
        <div className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-10 h-10 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
              5
            </div>
            <div className="flex-1">
              <h2 className="mt-0">Add Frontend Components</h2>
              <p className="text-slate-400 mt-2">
                Use provided React components to display recommendations
              </p>
            </div>
          </div>
          <div className="card">
            <CodeBlock language="jsx" code={`import RecommendationCard from '@/components/RecommendationCard'
import RecommendationAnalytics from '@/components/RecommendationAnalytics'

export function DreamRecommendations() {
  const { data: recommendations } = trpc.dreamRecommendations
    .getRecommendations.useQuery({
      currentMood: 'anxious',
      currentSymbols: ['water', 'falling'],
      currentThemes: ['fear']
    })

  return (
    <div>
      {recommendations?.map(rec => (
        <RecommendationCard key={rec.dreamId} recommendation={rec} />
      ))}
    </div>
  )
}`} />
          </div>
        </div>

        {/* Step 6 */}
        <div className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-10 h-10 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
              6
            </div>
            <div className="flex-1">
              <h2 className="mt-0">Integrate Caching</h2>
              <p className="text-slate-400 mt-2">
                Add in-memory caching for performance optimization
              </p>
            </div>
          </div>
          <div className="card">
            <CodeBlock language="typescript" code={`import { recommendationCache } from './services/recommendationCache'

// Cache results
recommendationCache.set('recommendations', params, results, 5 * 60 * 1000)

// Get cached results
const cached = recommendationCache.get('recommendations', params)

// Invalidate on new dream
recommendationCache.invalidateUser(userId)`} />
          </div>
        </div>

        {/* Step 7 */}
        <div className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-10 h-10 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
              7
            </div>
            <div className="flex-1">
              <h2 className="mt-0">Configure Settings</h2>
              <p className="text-slate-400 mt-2">
                Adjust weights and thresholds for your use case
              </p>
            </div>
          </div>
          <div className="card">
            <CodeBlock language="typescript" code={`const weights = {
  mood: 0.3,      // Increase for mood-focused
  symbols: 0.4,   // Increase for symbol-focused
  narrative: 0.2, // Increase for narrative-focused
  recency: 0.1    // Increase to prioritize recent
}

const minScore = 30 // 0-100, filter low-scoring recommendations`} />
          </div>
        </div>

        {/* Step 8 */}
        <div className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-10 h-10 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
              8
            </div>
            <div className="flex-1">
              <h2 className="mt-0">Test & Deploy</h2>
              <p className="text-slate-400 mt-2">
                Write tests and deploy your application
              </p>
            </div>
          </div>
          <div className="card">
            <CodeBlock language="bash" code={`# Run tests
pnpm test

# Build for production
pnpm build

# Deploy
pnpm deploy`} />
          </div>
        </div>

        {/* Next Steps */}
        <div className="card bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/50">
          <h3 className="mb-4">Next Steps</h3>
          <ul className="space-y-2">
            <li className="flex items-start gap-3">
              <CheckCircle2 size={20} className="text-primary mt-0.5 flex-shrink-0" />
              <span>Read the <a href="/implementation" className="text-primary hover:text-secondary">Implementation Guide</a> for detailed instructions</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 size={20} className="text-primary mt-0.5 flex-shrink-0" />
              <span>Check the <a href="/api" className="text-primary hover:text-secondary">API Reference</a> for all available procedures</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 size={20} className="text-primary mt-0.5 flex-shrink-0" />
              <span>Visit <a href="/troubleshooting" className="text-primary hover:text-secondary">Troubleshooting</a> if you encounter issues</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
