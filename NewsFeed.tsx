'use client'
import { useEffect, useState } from 'react'
import type { NewsItem } from '../lib/data'

const SENTIMENT_STYLES = {
  positive: { color: '#00C9A7', bg: 'rgba(0,201,167,0.1)', label: 'Positive' },
  neutral:  { color: '#8888A0', bg: 'rgba(136,136,160,0.1)', label: 'Neutral' },
  negative: { color: '#FF4D6D', bg: 'rgba(255,77,109,0.1)', label: 'Negative' },
}

interface NewsFeedProps {
  execName: string
  sampleItems: NewsItem[]
}

export function NewsFeed({ execName, sampleItems }: NewsFeedProps) {
  const [articles, setArticles] = useState<NewsItem[]>(sampleItems)
  const [source, setSource] = useState<'sample' | 'live'>('sample')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setArticles(sampleItems)
    setLoading(true)
    fetch(`/api/news?name=${encodeURIComponent(execName)}`)
      .then(r => r.json())
      .then(data => {
        if (data.articles?.length) {
          setArticles(data.articles)
          setSource(data.source === 'live' ? 'live' : 'sample')
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [execName])

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '0.5px solid var(--border)',
      borderRadius: 16,
      padding: '1.25rem',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <h2 style={{ fontSize: 15, fontWeight: 500, color: 'var(--text-primary)', margin: 0 }}>
          Editorial mentions
        </h2>
        <span style={{
          fontSize: 11,
          padding: '2px 8px',
          borderRadius: 20,
          background: source === 'live' ? 'rgba(0,201,167,0.1)' : 'rgba(136,136,160,0.1)',
          color: source === 'live' ? '#00C9A7' : '#8888A0',
        }}>
          {source === 'live' ? 'Live data' : 'Sample data'}
        </span>
      </div>

      {loading && (
        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>
          Fetching latest mentions...
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        {articles.map((item, i) => {
          const sent = SENTIMENT_STYLES[item.sentiment as keyof typeof SENTIMENT_STYLES] ?? SENTIMENT_STYLES.neutral
          return (
            <div key={i} style={{
              paddingTop: i === 0 ? 0 : 12,
              paddingBottom: i < articles.length - 1 ? 12 : 0,
              borderBottom: i < articles.length - 1 ? '0.5px solid var(--border-subtle)' : 'none',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: 13,
                    fontWeight: 500,
                    color: 'var(--text-primary)',
                    textDecoration: 'none',
                    lineHeight: 1.4,
                    flex: 1,
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#6B9FFF')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-primary)')}
                >
                  {item.title}
                </a>
                <span style={{
                  fontSize: 10,
                  padding: '2px 7px',
                  borderRadius: 10,
                  background: sent.bg,
                  color: sent.color,
                  flexShrink: 0,
                  marginTop: 2,
                }}>
                  {sent.label}
                </span>
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{item.outlet}</span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{item.date}</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
