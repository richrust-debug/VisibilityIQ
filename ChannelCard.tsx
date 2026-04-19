'use client'
import { useEffect, useState } from 'react'
import { Sparkline } from './Sparkline'
import type { ChannelData, Channel } from '../lib/data'
import { channelMeta } from '../lib/data'

interface ChannelCardProps {
  channel: Channel
  data: ChannelData
}

export function ChannelCard({ channel, data }: ChannelCardProps) {
  const meta = channelMeta[channel]
  const [filled, setFilled] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setFilled(true), 200)
    return () => clearTimeout(t)
  }, [data.score])

  const deltaStr = data.delta > 0 ? `+${data.delta}` : `${data.delta}`
  const deltaColor = data.delta > 0 ? '#00C9A7' : data.delta < 0 ? '#FF4D6D' : 'var(--text-secondary)'

  return (
    <div className="card-hover" style={{
      background: 'var(--bg-card)',
      border: '0.5px solid var(--border)',
      borderRadius: 16,
      padding: '1.25rem',
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: meta.bg,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 11, fontWeight: 500, color: meta.color,
            letterSpacing: '0.03em',
          }}>
            {channel === 'social' ? 'Li' : channel === 'editorial' ? 'Ed' : channel === 'ai' ? 'AI' : 'Se'}
          </div>
          <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>{meta.label}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
          <span style={{ fontSize: 22, fontWeight: 500, color: meta.color }}>{data.score}</span>
          <span style={{ fontSize: 11, color: deltaColor }}>{deltaStr}</span>
        </div>
      </div>

      {/* Bar */}
      <div>
        <div className="bar-track">
          <div
            className="bar-fill"
            style={{
              width: filled ? `${data.score}%` : '0%',
              background: meta.color,
            }}
          />
        </div>
      </div>

      {/* Metrics */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {data.metrics.map((m, i) => (
          <div key={i} style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            paddingBottom: i < data.metrics.length - 1 ? 8 : 0,
            borderBottom: i < data.metrics.length - 1 ? '0.5px solid var(--border-subtle)' : 'none',
          }}>
            <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{m.label}</span>
            <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-primary)' }}>{m.value}</span>
          </div>
        ))}
      </div>

      {/* Sparkline */}
      <div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>6-month trend</div>
        <Sparkline data={data.trend} color={meta.color} height={36} />
      </div>
    </div>
  )
}
