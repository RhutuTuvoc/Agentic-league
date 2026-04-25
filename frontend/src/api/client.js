import axios from 'axios'

// In production set VITE_API_URL to your Render backend URL (no trailing slash)
const baseURL = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api`
  : '/api'

const api = axios.create({ baseURL })

export const generateMap = (topic, userLevel = 'beginner') =>
  api.post('/generate-map', { topic, user_level: userLevel }).then(r => r.data)

export const getLesson = (nodeId, concept, topic, phase, userLevel = 'beginner') =>
  api.post('/get-lesson', {
    node_id: nodeId,
    concept,
    topic,
    phase,
    user_level: userLevel,
  }).then(r => r.data)

export const generateQuiz = (nodeId, concept, lessonContent) =>
  api.post('/generate-quiz', {
    node_id: nodeId,
    concept,
    lesson_content: lessonContent,
  }).then(r => r.data)

export const evaluateAnswer = (nodeId, concept, topic, isCorrect, attempts, userAnswer) =>
  api.post('/evaluate-answer', {
    node_id: nodeId,
    concept,
    topic,
    is_correct: isCorrect,
    attempts,
    user_answer: userAnswer,
  }).then(r => r.data)
