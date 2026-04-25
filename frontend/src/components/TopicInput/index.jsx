import { useState } from 'react'

const SUGGESTIONS = [
  'Machine Learning',
  'Stock Market Investing',
  'Quantum Physics',
  'Blockchain',
  'Meditation',
  'Startup Finance',
  'Climate Change',
  'Deep Learning',
]

const LEVELS = [
  { value: 'beginner', label: 'Rookie (Beginner)', emoji: '🌱' },
  { value: 'intermediate', label: 'Domestic Pro (Intermediate)', emoji: '🏏' },
  { value: 'advanced', label: 'International Star (Advanced)', emoji: '🌟' },
]

export default function TopicInput({ onSubmit, loading }) {
  const [topic, setTopic] = useState('')
  const [level, setLevel] = useState('beginner')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (topic.trim()) onSubmit(topic.trim(), level)
  }

  return (
    <div className="flex flex-col items-center justify-center h-full px-6 py-12">
      {/* Hero */}
      <div className="text-center mb-10">
        <div className="text-6xl mb-4">🏏</div>
        <h2 className="text-4xl font-bold text-gold-400 mb-2 tracking-tight">
          Welcome to Googly Academy
        </h2>
        <p className="text-gray-300 text-lg max-w-xl">
          Learn <em>anything</em> through the lens of IPL cricket. Enter a topic
          and your AI coach will build your personalized match plan.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="w-full max-w-lg space-y-5">
        <div>
          <label className="block text-sm text-gray-400 mb-2 uppercase tracking-wider">
            What do you want to master, Captain?
          </label>
          <input
            value={topic}
            onChange={e => setTopic(e.target.value)}
            placeholder="e.g. Machine Learning, Stock Market..."
            className="w-full bg-pitch-800 border border-pitch-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 text-lg"
          />
        </div>

        {/* Level selector */}
        <div>
          <label className="block text-sm text-gray-400 mb-2 uppercase tracking-wider">
            Your Experience Level
          </label>
          <div className="grid grid-cols-3 gap-3">
            {LEVELS.map(l => (
              <button
                key={l.value}
                type="button"
                onClick={() => setLevel(l.value)}
                className={`flex flex-col items-center gap-1 py-3 px-2 rounded-lg border text-sm transition-all ${
                  level === l.value
                    ? 'border-gold-500 bg-pitch-700 text-gold-400'
                    : 'border-pitch-600 bg-pitch-800 text-gray-400 hover:border-pitch-500'
                }`}
              >
                <span className="text-2xl">{l.emoji}</span>
                <span className="text-center leading-tight">{l.label}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={!topic.trim() || loading}
          className="w-full bg-gold-500 hover:bg-gold-600 disabled:opacity-50 disabled:cursor-not-allowed text-pitch-900 font-bold py-4 rounded-lg text-lg transition-colors"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="animate-spin">🏏</span> Preparing your match plan...
            </span>
          ) : (
            'Open the Strategy Board →'
          )}
        </button>
      </form>

      {/* Suggestions */}
      <div className="mt-8 text-center">
        <p className="text-gray-500 text-sm mb-3">Try these topics:</p>
        <div className="flex flex-wrap justify-center gap-2">
          {SUGGESTIONS.map(s => (
            <button
              key={s}
              onClick={() => setTopic(s)}
              className="text-xs bg-pitch-800 border border-pitch-600 hover:border-gold-500 hover:text-gold-400 text-gray-400 px-3 py-1.5 rounded-full transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
