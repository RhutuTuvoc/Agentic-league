export default function ResultCard({ adaptResult, quiz, onContinue, onRetry, onBack }) {
  const { isCorrect, result, message, selectedIndex, net_practice_node } = adaptResult

  const isSix = isCorrect
  const isNetPractice = result === 'net_practice'

  return (
    <div className="flex flex-col items-center justify-center h-full p-8 text-center">
      {/* Result badge */}
      <div className={`six-animation text-7xl mb-4`}>
        {isSix ? '🏏' : isNetPractice ? '🎯' : '⬅️'}
      </div>

      <h2 className={`text-4xl font-bold mb-2 ${
        isSix ? 'text-gold-400' : isNetPractice ? 'text-purple-400' : 'text-yellow-400'
      }`}>
        {isSix ? 'SIX!' : isNetPractice ? 'Net Practice!' : 'Moving On!'}
      </h2>

      {/* Coach message */}
      <div className="bg-pitch-800 border border-pitch-600 rounded-xl p-4 mb-6 max-w-md">
        <p className="text-gray-300 text-sm italic">🎙️ &ldquo;{message}&rdquo;</p>
      </div>

      {/* Correct answer reveal (if wrong) */}
      {!isCorrect && quiz && (
        <div className="bg-pitch-800 border border-green-800 rounded-lg p-3 mb-4 max-w-md text-left w-full">
          <p className="text-xs text-green-400 uppercase tracking-wider mb-1">Correct Answer</p>
          <p className="text-white text-sm font-semibold">{quiz.options[quiz.correct_index]}</p>
          <p className="text-gray-400 text-xs mt-2">{quiz.explanation}</p>
        </div>
      )}

      {/* Net Practice info */}
      {isNetPractice && net_practice_node && (
        <div className="bg-purple-900/30 border border-purple-700 rounded-lg p-3 mb-4 max-w-md text-left w-full">
          <p className="text-xs text-purple-400 uppercase tracking-wider mb-1">🏟️ Your Net Practice Session</p>
          <p className="text-white text-sm font-semibold">{net_practice_node.label}</p>
          <p className="text-gray-400 text-xs mt-1 italic">{net_practice_node.simpler_analogy}</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-col gap-3 w-full max-w-xs">
        {isNetPractice && (
          <button
            onClick={onContinue}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-lg transition-colors"
          >
            Go to Net Practice →
          </button>
        )}
        <button
          onClick={onContinue}
          className="w-full bg-gold-500 hover:bg-gold-600 text-pitch-900 font-bold py-3 rounded-lg transition-colors"
        >
          {isNetPractice ? 'Skip to Next Node →' : 'Back to Strategy Board →'}
        </button>
        {!isCorrect && (
          <button
            onClick={onRetry}
            className="w-full border border-pitch-600 text-gray-300 hover:text-white py-2 rounded-lg text-sm transition-colors"
          >
            Try Again
          </button>
        )}
      </div>
    </div>
  )
}
