import { Mail, Linkedin, Github } from 'lucide-react'

export default function Contact() {
  return (
    <div className="section">
      <div className="container-custom max-w-2xl">
        <h1 className="mb-4">Contact & Support</h1>
        <p className="text-xl text-slate-400 mb-12">
          Get in touch with the creator and team
        </p>

        <div className="card mb-8">
          <h2>Creator</h2>
          <div className="mt-6 space-y-4">
            <div>
              <h3 className="font-semibold text-lg">Eng. Dr. Gerson Japhet Fumbuka</h3>
              <p className="text-slate-400 text-sm mt-1">DBA Student at INTI International University and Colleges</p>
              <p className="text-slate-400 text-sm">Nilai, Negeri Sembilani, Malaysia</p>
            </div>
            <div className="flex flex-col gap-3">
              <a href="mailto:gfumbuka@eacthinktank.org" className="flex items-center gap-2 text-primary hover:text-secondary transition">
                <Mail size={20} />
                gfumbuka@eacthinktank.org
              </a>
            </div>
          </div>
        </div>

        <div className="card mb-8">
          <h2>About This Project</h2>
          <p className="text-slate-400 mt-4">
            The Dream Recommendation System is a comprehensive skill created to help developers quickly implement AI-powered dream recommendation features in their applications. It combines advanced similarity algorithms, LLM-based analysis, and performance optimization techniques.
          </p>
          <p className="text-slate-400 mt-4">
            This project demonstrates best practices in:
          </p>
          <ul className="text-slate-400 mt-3 space-y-2 ml-4">
            <li>• Algorithm design and optimization</li>
            <li>• Database schema design</li>
            <li>• AI/LLM integration</li>
            <li>• Performance caching strategies</li>
            <li>• React component architecture</li>
            <li>• tRPC API design</li>
          </ul>
        </div>

        <div className="card bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/50">
          <h2>Contributing</h2>
          <p className="text-slate-300 mt-4">
            Interested in improving this skill? Contributions are welcome!
          </p>
          <p className="text-slate-400 text-sm mt-3">
            You can contribute by:
          </p>
          <ul className="text-slate-400 text-sm mt-3 space-y-2 ml-4">
            <li>• Reporting issues or bugs</li>
            <li>• Suggesting improvements</li>
            <li>• Adding new features</li>
            <li>• Improving documentation</li>
            <li>• Sharing your implementation stories</li>
          </ul>
        </div>

        <div className="card mt-8">
          <h2>Resources</h2>
          <div className="mt-4 space-y-3">
            <p className="text-slate-400">
              <span className="font-semibold text-slate-200">Skill Location:</span><br />
              <code className="text-sm bg-slate-900 px-2 py-1 rounded">/home/ubuntu/skills/dream-recommendation-system</code>
            </p>
            <p className="text-slate-400">
              <span className="font-semibold text-slate-200">Documentation:</span><br />
              Check the skill's SKILL.md and references/implementation_guide.md for comprehensive documentation
            </p>
            <p className="text-slate-400">
              <span className="font-semibold text-slate-200">Code Examples:</span><br />
              Templates and scripts are available in the skill's templates/ and scripts/ directories
            </p>
          </div>
        </div>

        <div className="card mt-8 bg-slate-800/50 border-slate-600">
          <h2>License</h2>
          <p className="text-slate-400 mt-4">
            This skill is provided as-is for use in dream journaling and recommendation applications. See the skill's LICENSE.txt for complete terms.
          </p>
        </div>
      </div>
    </div>
  )
}
