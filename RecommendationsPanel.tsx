'use client'
import { useState } from 'react'
import type { Recommendation, Channel } from '../lib/data'
import { channelMeta } from '../lib/data'

const FILTERS: { label: string; value: Channel | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Social', value: 'social' },
  { label: 'Editorial', value: 'editorial' },
  { label: 'AI search', value: 'ai' },
  { label: 'SEO', value: 'seo' },
]

const PRIORITY_LABELS = { high: 'High priority', medium: 'Medium', low: 'Low' }
const EFFORT_LABELS = { low: 'Quick win', medium: 'Moderate effort', high: 'Sustained effort' }

interface RecsProps {
  recs: Recommendation[]
}

export function RecommendationsPanel({ recs }: RecsProps) {
  const [filter, setFilter] = useState<Channel | 'all'>('all')

  const visible = recs.filter(r => filter === 'all' || r.channel === filter)

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '0.5px solid var(--border)',
      borderRadius: 16,
      padding: '1.25rem',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: 10 }}>
        <div>
          <h2 style={{ fontSize: 15, fontWeight: 500, color: 'var(--text-primary)', margin: 0 }}>
            Actionable recommendations
          </h2>
          <p style={{ fontSize: 12, color: 'var(--text-secondary)', margin: '2px 0 0' }}>
            {recs.filter(r => r.priority === 'high').length} high-priority actions identified
          </p>
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {FILTERS.map(f => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              style={{
                padding: '4px 12px',
                borderRadius: 20,
                border: '0.5px solid',
                borderColor: filter === f.value ? 'rgba(255,255,255,0.2)' : 'var(--border)',
                background: filter === f.value ? 'var(--bg-elevated)' : 'transparent',
                color: filter === f.value ? 'var(--text-primary)' : 'var(--text-secondary)',
                fontSize: 12,
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Recs list */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {visible.map((rec, i) => {
          const meta = channelMeta[rec.channel]
          return (
            <div key={rec.id} style={{
              display: 'flex',
              gap: 14,
              paddingTop: i === 0 ? 0 : 16,
              paddingBottom: i < visible.length - 1 ? 16 : 0,
              borderBottom: i < visible.length - 1 ? '0.5px solid var(--border-subtle)' : 'none',
            }}>
              <div className={`priority-bar priority-${rec.priority}`} />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>
                    {rec.action}
                  </span>
                  <span className={`pill ${meta.pill}`}>{meta.label}</span>
                </div>
                <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, margin: '0 0 8px' }}>
                  {rec.detail}
                </p>
                <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                    {PRIORITY_LABELS[rec.priority]}
                  </span>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                    {EFFORT_LABELS[rec.effort]}
                  </span>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                    {rec.timeframe}
                  </span>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 3 }}>
                    Impact
                    {[1,2,3,4,5].map(n => (
                      <span key={n} style={{
                        width: 6, height: 6, borderRadius: '50%',
                        background: n <= rec.impact ? '#00C9A7' : 'rgba(255,255,255,0.1)',
                        display: 'inline-block',
                        marginLeft: 2,
                      }} />
                    ))}
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {visible.length === 0 && (
        <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)', fontSize: 13 }}>
          No recommendations for this channel yet.
        </div>
      )}
    </div>
  )
}
