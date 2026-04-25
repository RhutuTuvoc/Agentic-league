import { useConceptMap } from './hooks/useConceptMap'
import Header from './components/Header/index.jsx'
import TopicInput from './components/TopicInput/index.jsx'
import StrategyBoard from './components/StrategyBoard/index.jsx'
import CoachPanel from './components/CoachPanel/index.jsx'
import QuizModal from './components/QuizModal/index.jsx'

export default function App() {
  const {
    topic, userLevel, setUserLevel,
    flowNodes, flowEdges, mapData,
    selectedNode, lesson, quiz, adaptResult,
    loading, error, phase,
    progress, completedCount, totalCount,
    loadMap, openLesson, faceGoogly, submitAnswer, retryQuiz, backToMap,
  } = useConceptMap()

  const hasNetPractice = mapData?.nodes.some(n => n.is_net_practice) ?? false

  const handleNewTopic = () => {
    window.location.reload()
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-pitch-900">
      <Header
        topic={topic}
        progress={progress}
        completedCount={completedCount}
        totalCount={totalCount}
        onBack={handleNewTopic}
      />

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Phase: idle — topic input */}
        {phase === 'idle' && (
          <div className="flex-1">
            <TopicInput
              onSubmit={(t, level) => { setUserLevel(level); loadMap(t, level) }}
              loading={loading}
            />
          </div>
        )}

        {/* Phase: map — strategy board */}
        {phase === 'map' && (
          <div className="flex-1 overflow-hidden">
            {loading ? (
              <div className="h-full flex items-center justify-center gap-3 text-gray-400">
                <span className="text-3xl animate-spin">🏏</span>
                <span>Building your strategy board...</span>
              </div>
            ) : (
              <StrategyBoard
                nodes={flowNodes}
                edges={flowEdges}
                onNodeClick={openLesson}
                hasNetPractice={hasNetPractice}
              />
            )}
          </div>
        )}

        {/* Phase: lesson / quiz / result — board + right panel */}
        {(phase === 'lesson' || phase === 'quiz' || phase === 'result') && (
          <>
            <div className="flex-1 overflow-hidden">
              <StrategyBoard
                nodes={flowNodes}
                edges={flowEdges}
                onNodeClick={openLesson}
                hasNetPractice={hasNetPractice}
              />
            </div>

            {/* Right panel */}
            <div className="w-96 border-l border-pitch-600 bg-pitch-800 overflow-hidden flex flex-col shrink-0">
              {(phase === 'lesson') && (
                <CoachPanel
                  lesson={lesson}
                  loading={loading}
                  error={error}
                  onFaceGoogly={faceGoogly}
                  onBack={backToMap}
                />
              )}
              {(phase === 'quiz' || phase === 'result') && (
                <QuizModal
                  quiz={quiz}
                  adaptResult={phase === 'result' ? adaptResult : null}
                  loading={loading}
                  error={error}
                  onSubmit={submitAnswer}
                  onRetry={retryQuiz}
                  onBack={backToMap}
                  phase={phase}
                />
              )}
            </div>
          </>
        )}
      </div>

      {/* Global error toast */}
      {error && phase === 'map' && (
        <div className="fixed bottom-4 right-4 bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded-lg text-sm max-w-sm z-50">
          <strong>Error:</strong> {error}
        </div>
      )}
    </div>
  )
}
