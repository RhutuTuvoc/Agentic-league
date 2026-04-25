export default function Header({ topic, progress, completedCount, totalCount, onBack }) {
  return (
    <header className="bg-pitch-800 border-b border-pitch-600 px-6 py-3 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-3">
        <span className="text-2xl">🏏</span>
        <div>
          <h1 className="text-gold-400 font-bold text-lg leading-tight font-scoreboard tracking-wide">
            GOOGLY ACADEMY
          </h1>
          {topic && (
            <p className="text-green-300 text-xs tracking-widest uppercase">{topic}</p>
          )}
        </div>
      </div>

      {topic && (
        <div className="flex items-center gap-6">
          {/* Scoreboard */}
          <div className="bg-pitch-900 border border-pitch-600 rounded px-4 py-2 font-scoreboard text-center">
            <div className="text-gold-400 text-xs mb-1">RUNS / WICKETS</div>
            <div className="text-white text-lg font-bold">
              {completedCount} / {totalCount}
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-40">
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>Progress</span>
              <span className="text-gold-400">{progress}%</span>
            </div>
            <div className="h-2 bg-pitch-900 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-powerplay via-gold-500 to-death-overs transition-all duration-500 rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <button
            onClick={onBack}
            className="text-xs text-gray-400 hover:text-gold-400 transition-colors border border-pitch-600 px-3 py-1.5 rounded"
          >
            New Topic
          </button>
        </div>
      )}
    </header>
  )
}
