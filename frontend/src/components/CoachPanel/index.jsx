import ReactMarkdown from 'react-markdown'

const PHASE_COLORS = {
  powerplay: 'text-green-400 border-green-600',
  middle_overs: 'text-yellow-400 border-yellow-600',
  death_overs: 'text-red-400 border-red-600',
  net_practice: 'text-purple-400 border-purple-600',
}

const PHASE_EMOJI = {
  powerplay: '⚡',
  middle_overs: '🏏',
  death_overs: '🔥',
  net_practice: '💜',
}

export default function CoachPanel({ lesson, loading, error, onFaceGoogly, onBack }) {
  if (loading) {
    return (
      <div className="h-full flex flex-col items-center justify-center gap-4 text-gray-400">
        <div className="text-4xl animate-bounce-slow">🎙️</div>
        <p className="text-sm">Coach is preparing your lesson...</p>
        <div className="w-32 h-1 bg-pitch-700 rounded-full overflow-hidden">
          <div className="h-full w-1/2 bg-gold-500 rounded-full animate-pulse" />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="h-full flex flex-col items-center justify-center gap-3 p-6 text-center">
        <div className="text-3xl">😅</div>
        <p className="text-red-400 text-sm">{error}</p>
        <button onClick={onBack} className="text-xs text-gold-400 underline">Back to Strategy Board</button>
      </div>
    )
  }

  if (!lesson) return null

  const phaseClass = PHASE_COLORS[lesson.phase] || 'text-green-400 border-green-600'
  const phaseEmoji = PHASE_EMOJI[lesson.phase] || '⚡'

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Coach header */}
      <div className="bg-pitch-800 border-b border-pitch-600 px-4 py-3 shrink-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xl">🎙️</span>
          <span className="text-gold-400 font-bold text-sm uppercase tracking-wider">Your Coach</span>
          <span className={`ml-auto text-xs font-scoreboard font-bold ${phaseClass.split(' ')[0]}`}>
            {phaseEmoji} {lesson.phase.replace('_', ' ').toUpperCase()}
          </span>
        </div>
        <h2 className="text-white font-bold text-lg leading-tight">{lesson.concept}</h2>
      </div>

      {/* Scrollable lesson content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* IPL Analogy callout */}
        <div className={`border-l-4 pl-4 py-2 bg-pitch-800 rounded-r-lg ${phaseClass.split(' ')[1]}`}>
          <p className="text-xs text-gray-400 uppercase tracking-wider mb-1 font-scoreboard">
            🏟️ IPL Analogy
          </p>
          <p className="text-gray-200 text-sm italic">{lesson.ipl_analogy}</p>
        </div>

        {/* Main content */}
        <div className="prose prose-invert prose-sm max-w-none text-gray-300 leading-relaxed text-sm">
          <ReactMarkdown>{lesson.content}</ReactMarkdown>
        </div>

        {/* Player example */}
        <div className="bg-pitch-800 rounded-lg p-3 border border-pitch-600">
          <p className="text-xs text-gold-400 uppercase tracking-wider mb-1 font-scoreboard">
            🌟 Player Example
          </p>
          <p className="text-gray-300 text-sm">{lesson.player_example}</p>
        </div>

        {/* Key points */}
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wider mb-2 font-scoreboard">
            📋 Key Takeaways
          </p>
          <ul className="space-y-2">
            {lesson.key_points.map((pt, i) => (
              <li key={i} className="flex gap-2 text-sm text-gray-300">
                <span className="text-gold-500 mt-0.5 shrink-0">▸</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* CTA */}
      <div className="shrink-0 p-4 border-t border-pitch-600 space-y-2">
        <button
          onClick={onFaceGoogly}
          className="w-full bg-gold-500 hover:bg-gold-600 text-pitch-900 font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          <span>🏏</span> Face the Googly!
        </button>
        <button
          onClick={onBack}
          className="w-full text-gray-400 hover:text-white text-sm py-2 transition-colors"
        >
          ← Back to Strategy Board
        </button>
      </div>
    </div>
  )
}
