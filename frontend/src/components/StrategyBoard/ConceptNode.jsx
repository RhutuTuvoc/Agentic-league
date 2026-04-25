import { Handle, Position } from '@xyflow/react'

const PHASE_COLORS = {
  powerplay: { bg: '#1a4a2e', border: '#2ecc71', text: '#2ecc71', badge: 'bg-green-900 text-green-300' },
  middle_overs: { bg: '#4a3a0a', border: '#f39c12', text: '#f39c12', badge: 'bg-yellow-900 text-yellow-300' },
  death_overs: { bg: '#4a1a1a', border: '#e74c3c', text: '#e74c3c', badge: 'bg-red-900 text-red-300' },
  net_practice: { bg: '#2a1a4a', border: '#9b59b6', text: '#9b59b6', badge: 'bg-purple-900 text-purple-300' },
}

const PHASE_SHORT = {
  powerplay: 'POWERPLAY',
  middle_overs: 'MID OVERS',
  death_overs: 'DEATH OVRS',
  net_practice: 'NET PRACTICE',
}

export default function ConceptNode({ data, selected }) {
  const colors = PHASE_COLORS[data.phase] || PHASE_COLORS.powerplay
  const isLocked = !data.unlocked
  const isCompleted = data.completed

  return (
    <div
      className="relative rounded-xl transition-all duration-200"
      style={{
        width: 180,
        background: isLocked ? '#1a2a20' : colors.bg,
        border: `2px solid ${isLocked ? '#2d3d30' : selected ? '#f0a500' : colors.border}`,
        opacity: isLocked ? 0.55 : 1,
        boxShadow: selected ? `0 0 16px ${colors.border}55` : isCompleted ? `0 0 8px ${colors.border}44` : 'none',
      }}
    >
      <Handle type="target" position={Position.Left} style={{ background: colors.border, border: 'none' }} />

      <div className="p-3">
        {/* Phase badge */}
        <div className="flex items-center justify-between mb-2">
          <span className={`text-xs font-bold px-2 py-0.5 rounded ${colors.badge} font-scoreboard`}>
            {PHASE_SHORT[data.phase]}
          </span>
          <span className="text-base">
            {isLocked ? '🔒' : isCompleted ? '✅' : data.is_net_practice ? '🏏' : '⚡'}
          </span>
        </div>

        {/* Label */}
        <p className="text-white text-sm font-semibold leading-tight mb-2">{data.label}</p>

        {/* Short analogy */}
        {!isLocked && (
          <p className="text-gray-400 text-xs leading-tight italic line-clamp-2">
            {data.short_analogy}
          </p>
        )}

        {isLocked && (
          <p className="text-gray-600 text-xs">Complete previous node to unlock</p>
        )}
      </div>

      <Handle type="source" position={Position.Right} style={{ background: colors.border, border: 'none' }} />
    </div>
  )
}
