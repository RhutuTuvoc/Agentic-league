import { useState } from 'react'
import ResultCard from './ResultCard'

const OPTION_LETTERS = ['A', 'B', 'C', 'D']

export default function QuizModal({
  quiz,
  adaptResult,
  loading,
  error,
  onSubmit,
  onRetry,
  onBack,
  phase,
}) {
  const [selected, setSelected] = useState(null)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (selected === null) return
    setSubmitted(true)
    onSubmit(selected)
  }

  const handleRetry = () => {
    setSelected(null)
    setSubmitted(false)
    onRetry()
  }

  if (loading) {
    return (
      <div className="h-full flex flex-col items-center justify-center gap-4 text-gray-400">
        <div className="text-5xl animate-spin">🏏</div>
        <p className="text-sm">Preparing your Googly...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="h-full flex flex-col items-center justify-center gap-3 p-6 text-center">
        <p className="text-red-400 text-sm">{error}</p>
        <button onClick={onBack} className="text-xs text-gold-400 underline">Back to Strategy Board</button>
      </div>
    )
  }

  if (adaptResult) {
    return (
      <ResultCard
        adaptResult={adaptResult}
        quiz={quiz}
        onContinue={onBack}
        onRetry={handleRetry}
        onBack={onBack}
      />
    )
  }

  if (!quiz) return null

  const difficultyColor = {
    powerplay: 'text-green-400',
    middle_overs: 'text-yellow-400',
    death_overs: 'text-red-400',
    net_practice: 'text-purple-400',
  }[quiz.difficulty] || 'text-green-400'

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-pitch-800 border-b border-pitch-600 px-4 py-3 shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-xl">🎳</span>
          <span className="text-gold-400 font-bold text-sm uppercase tracking-wider">Googly Bowl!</span>
          <span className={`ml-auto text-xs font-scoreboard font-bold ${difficultyColor}`}>
            {quiz.difficulty.replace('_', ' ').toUpperCase()}
          </span>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {/* Question */}
        <div className="bg-pitch-800 border border-pitch-600 rounded-xl p-4">
          <p className="text-white font-semibold text-base leading-snug">{quiz.question}</p>
        </div>

        {/* Options */}
        <div className="space-y-3">
          {quiz.options.map((opt, i) => {
            const isSelected = selected === i
            const isCorrect = submitted && i === quiz.correct_index
            const isWrong = submitted && isSelected && i !== quiz.correct_index

            return (
              <button
                key={i}
                onClick={() => !submitted && setSelected(i)}
                disabled={submitted}
                className={`w-full text-left flex items-start gap-3 p-3 rounded-lg border transition-all ${
                  isCorrect
                    ? 'border-green-500 bg-green-900/30 text-green-300'
                    : isWrong
                    ? 'border-red-500 bg-red-900/30 text-red-300'
                    : isSelected
                    ? 'border-gold-500 bg-pitch-700 text-white'
                    : 'border-pitch-600 bg-pitch-800 text-gray-300 hover:border-pitch-500 hover:text-white'
                }`}
              >
                <span className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  isCorrect ? 'bg-green-600 text-white'
                  : isWrong ? 'bg-red-600 text-white'
                  : isSelected ? 'bg-gold-500 text-pitch-900'
                  : 'bg-pitch-700 text-gray-400'
                }`}>
                  {OPTION_LETTERS[i]}
                </span>
                <span className="text-sm leading-snug">{opt}</span>
              </button>
            )
          })}
        </div>

        {/* Explanation after submit */}
        {submitted && (
          <div className="bg-pitch-800 border border-pitch-600 rounded-lg p-3">
            <p className="text-xs text-gold-400 uppercase tracking-wider mb-1 font-scoreboard">
              Coach&rsquo;s Explanation
            </p>
            <p className="text-gray-300 text-sm">{quiz.explanation}</p>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="shrink-0 p-4 border-t border-pitch-600 space-y-2">
        {!submitted ? (
          <button
            onClick={handleSubmit}
            disabled={selected === null}
            className="w-full bg-gold-500 hover:bg-gold-600 disabled:opacity-40 disabled:cursor-not-allowed text-pitch-900 font-bold py-3 rounded-lg transition-colors"
          >
            Submit Answer
          </button>
        ) : (
          <button
            onClick={() => onSubmit(selected)}
            disabled={loading}
            className="w-full bg-gold-500 hover:bg-gold-600 text-pitch-900 font-bold py-3 rounded-lg transition-colors"
          >
            {loading ? 'Evaluating...' : 'See Coach Feedback →'}
          </button>
        )}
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
