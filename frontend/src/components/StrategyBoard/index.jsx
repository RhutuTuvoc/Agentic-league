import { useCallback } from 'react'
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import ConceptNode from './ConceptNode'

const nodeTypes = { conceptNode: ConceptNode }

const PHASE_LABELS = [
  { key: 'powerplay', label: '⚡ POWERPLAY (Overs 1–6)', y: 55, color: '#2ecc71' },
  { key: 'middle_overs', label: '🏏 MIDDLE OVERS (Overs 7–15)', y: 255, color: '#f39c12' },
  { key: 'death_overs', label: '🔥 DEATH OVERS (Overs 16–20)', y: 455, color: '#e74c3c' },
  { key: 'net_practice', label: '💜 NET PRACTICE', y: 655, color: '#9b59b6' },
]

export default function StrategyBoard({ nodes, edges, onNodeClick, hasNetPractice }) {
  const handleNodeClick = useCallback((_, node) => {
    onNodeClick(node)
  }, [onNodeClick])

  const visiblePhaseLabels = PHASE_LABELS.filter(
    p => p.key !== 'net_practice' || hasNetPractice
  )

  return (
    <div className="relative w-full h-full">
      {/* Phase labels (overlaid on the canvas) */}
      <div className="absolute left-0 top-0 w-full h-full pointer-events-none z-10">
        {visiblePhaseLabels.map(p => (
          <div
            key={p.key}
            className="absolute left-3 font-scoreboard text-xs font-bold tracking-widest opacity-60"
            style={{ top: p.y, color: p.color }}
          >
            {p.label}
          </div>
        ))}
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodeClick={handleNodeClick}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.3}
        maxZoom={2}
        defaultEdgeOptions={{ animated: false }}
      >
        <Background variant={BackgroundVariant.Dots} color="#1f4d35" gap={24} size={1.5} />
        <Controls />
        <MiniMap
          nodeColor={(node) => {
            if (!node.data.unlocked) return '#2d3d30'
            if (node.data.completed) return '#27ae60'
            const colors = { powerplay: '#2ecc71', middle_overs: '#f39c12', death_overs: '#e74c3c', net_practice: '#9b59b6' }
            return colors[node.data.phase] || '#2ecc71'
          }}
          maskColor="#0d1f1788"
        />
      </ReactFlow>
    </div>
  )
}
