import { useState, useCallback } from 'react'
import { generateMap, getLesson, generateQuiz, evaluateAnswer } from '../api/client'

const PHASE_Y = { powerplay: 80, middle_overs: 280, death_overs: 480, net_practice: 680 }
const PHASE_X_START = 80
const PHASE_X_GAP = 220

function buildFlowNodes(nodes) {
  const phaseCounts = {}
  return nodes.map(node => {
    const p = node.phase
    phaseCounts[p] = (phaseCounts[p] || 0) + 1
    const col = phaseCounts[p] - 1
    return {
      id: node.id,
      type: 'conceptNode',
      position: { x: PHASE_X_START + col * PHASE_X_GAP, y: PHASE_Y[p] || 80 },
      data: { ...node },
    }
  })
}

function buildFlowEdges(edges, nodes) {
  const nodeMap = Object.fromEntries(nodes.map(n => [n.id, n]))
  return edges.map(e => ({
    id: e.id,
    source: e.source,
    target: e.target,
    animated: nodeMap[e.source]?.unlocked ?? false,
    style: {
      stroke: nodeMap[e.source]?.unlocked ? '#f0a500' : '#555',
      strokeWidth: 2,
      strokeDasharray: nodeMap[e.source]?.unlocked ? undefined : '6 3',
    },
  }))
}

export function useConceptMap() {
  const [topic, setTopicState] = useState('')
  const [userLevel, setUserLevel] = useState('beginner')
  const [mapData, setMapData] = useState(null)
  const [flowNodes, setFlowNodes] = useState([])
  const [flowEdges, setFlowEdges] = useState([])
  const [selectedNode, setSelectedNode] = useState(null)
  const [lesson, setLesson] = useState(null)
  const [quiz, setQuiz] = useState(null)
  const [quizAttempts, setQuizAttempts] = useState(0)
  const [adaptResult, setAdaptResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [phase, setPhase] = useState('idle') // idle | map | lesson | quiz | result

  const loadMap = useCallback(async (t, level) => {
    setLoading(true)
    setError(null)
    try {
      const data = await generateMap(t, level)
      setMapData(data)
      setTopicState(t)
      const fn = buildFlowNodes(data.nodes)
      const fe = buildFlowEdges(data.edges, data.nodes)
      setFlowNodes(fn)
      setFlowEdges(fe)
      setPhase('map')
    } catch (e) {
      setError(e.response?.data?.detail || e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  const openLesson = useCallback(async (node) => {
    if (!node.data.unlocked) return
    setSelectedNode(node)
    setLesson(null)
    setQuiz(null)
    setAdaptResult(null)
    setQuizAttempts(0)
    setLoading(true)
    setError(null)
    setPhase('lesson')
    try {
      const data = await getLesson(
        node.id, node.data.label, topic, node.data.phase, userLevel
      )
      setLesson(data)
    } catch (e) {
      setError(e.response?.data?.detail || e.message)
    } finally {
      setLoading(false)
    }
  }, [topic, userLevel])

  const faceGoogly = useCallback(async () => {
    if (!lesson || !selectedNode) return
    setQuiz(null)
    setLoading(true)
    setError(null)
    setPhase('quiz')
    try {
      const data = await generateQuiz(selectedNode.id, lesson.concept, lesson.content)
      setQuiz(data)
    } catch (e) {
      setError(e.response?.data?.detail || e.message)
    } finally {
      setLoading(false)
    }
  }, [lesson, selectedNode])

  const submitAnswer = useCallback(async (optionIndex) => {
    if (!quiz || !selectedNode || !mapData) return
    const isCorrect = optionIndex === quiz.correct_index
    const attempts = quizAttempts + 1
    setQuizAttempts(attempts)
    setLoading(true)
    setError(null)
    try {
      const result = await evaluateAnswer(
        selectedNode.id,
        quiz.question,
        topic,
        isCorrect,
        attempts,
        quiz.options[optionIndex],
      )
      setAdaptResult({ ...result, isCorrect, selectedIndex: optionIndex })
      setPhase('result')

      // Update node/edge state in the map
      setMapData(prev => {
        if (!prev) return prev
        const updatedNodes = prev.nodes.map(n => {
          if (n.id === selectedNode.id) return { ...n, completed: true }
          // Unlock the next node(s)
          const isNextNode = prev.edges.some(
            e => e.source === selectedNode.id && e.target === n.id
          )
          if (isNextNode) return { ...n, unlocked: true }
          // Add net practice node
          if (result.net_practice_node && n.id === result.net_practice_node.id) {
            return { ...n, unlocked: true }
          }
          return n
        })

        let allNodes = updatedNodes
        if (result.net_practice_node && result.result === 'net_practice') {
          const alreadyExists = updatedNodes.some(n => n.id === result.net_practice_node.id)
          if (!alreadyExists) {
            allNodes = [
              ...updatedNodes,
              {
                id: result.net_practice_node.id,
                label: result.net_practice_node.label,
                phase: 'net_practice',
                phase_label: 'Net Practice',
                short_analogy: result.net_practice_node.simpler_analogy,
                unlocked: true,
                completed: false,
                is_net_practice: true,
              },
            ]
          }
        }

        const fn = buildFlowNodes(allNodes)
        const fe = buildFlowEdges(prev.edges, allNodes)
        setFlowNodes(fn)
        setFlowEdges(fe)
        return { ...prev, nodes: allNodes }
      })
    } catch (e) {
      setError(e.response?.data?.detail || e.message)
    } finally {
      setLoading(false)
    }
  }, [quiz, selectedNode, mapData, quizAttempts, topic])

  const retryQuiz = useCallback(() => {
    setPhase('quiz')
    setAdaptResult(null)
  }, [])

  const backToMap = useCallback(() => {
    setPhase('map')
    setSelectedNode(null)
    setLesson(null)
    setQuiz(null)
    setAdaptResult(null)
  }, [])

  const completedCount = mapData?.nodes.filter(n => n.completed).length || 0
  const totalCount = mapData?.nodes.filter(n => !n.is_net_practice).length || 0
  const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

  return {
    topic, userLevel, setUserLevel,
    mapData, flowNodes, flowEdges,
    selectedNode, lesson, quiz, adaptResult,
    loading, error, phase,
    progress, completedCount, totalCount,
    loadMap, openLesson, faceGoogly, submitAnswer, retryQuiz, backToMap,
  }
}
