export type Priority = 'high' | 'medium' | 'low'
export type Channel = 'social' | 'editorial' | 'ai' | 'seo'

export interface Recommendation {
  id: string
  priority: Priority
  channel: Channel
  action: string
  detail: string
  impact: number // 1-5
  effort: 'low' | 'medium' | 'high'
  timeframe: string
}

export interface ChannelData {
  score: number
  delta: number
  metrics: { label: string; value: string }[]
  trend: number[] // last 6 months
}

export interface Executive {
  id: string
  name: string
  title: string
  company: string
  avatar: string
  overall: number
  overallDelta: number
  status: 'Strong' | 'Developing' | 'Needs work'
  summary: string
  social: ChannelData
  editorial: ChannelData
  ai: ChannelData
  seo: ChannelData
  recommendations: Recommendation[]
  newsItems: NewsItem[]
}

export interface NewsItem {
  title: string
  outlet: string
  date: string
  sentiment: 'positive' | 'neutral' | 'negative'
  url: string
}

export const executives: Executive[] = [
  {
    id: 'sarah-chen',
    name: 'Sarah Chen',
    title: 'Chief Executive Officer',
    company: 'Acme Corp',
    avatar: 'SC',
    overall: 62,
    overallDelta: 4,
    status: 'Developing',
    summary: 'Strong SEO and social foundation. AI search visibility is the critical gap — cited in fewer than half of relevant queries. Editorial coverage is growing but concentrated in 2–3 outlets.',
    social: {
      score: 71,
      delta: 8,
      metrics: [
        { label: 'Followers (LinkedIn + X)', value: '48.2K' },
        { label: 'Avg engagement rate', value: '3.4%' },
        { label: 'Post frequency', value: '4× / week' },
        { label: 'Share of voice vs peers', value: '28%' },
      ],
      trend: [52, 58, 61, 64, 67, 71],
    },
    editorial: {
      score: 55,
      delta: 3,
      metrics: [
        { label: 'Mentions (90 days)', value: '23' },
        { label: 'Sentiment', value: '74% positive' },
        { label: 'Unique outlets', value: '8' },
        { label: 'Tier-1 placements', value: '3' },
      ],
      trend: [44, 47, 49, 51, 53, 55],
    },
    ai: {
      score: 48,
      delta: -2,
      metrics: [
        { label: 'Overall visibility', value: 'Moderate' },
        { label: 'Cited in AI answers', value: '12 responses' },
        { label: 'Relevant queries surfaced', value: '68%' },
        { label: 'Context accuracy', value: '81%' },
      ],
      trend: [55, 54, 52, 50, 50, 48],
    },
    seo: {
      score: 74,
      delta: 5,
      metrics: [
        { label: 'Name search ranking', value: 'Page 1, #2' },
        { label: 'Quality backlinks', value: '142' },
        { label: 'Branded queries / mo', value: '38' },
        { label: 'Domain authority mentions', value: '67 DA avg' },
      ],
      trend: [60, 63, 67, 69, 71, 74],
    },
    recommendations: [
      {
        id: 'sc-1',
        priority: 'high',
        channel: 'ai',
        action: 'Build AI-cited content assets',
        detail: 'Publish 2–3 long-form thought leadership pieces on topics where AI models currently surface competitors. Use clear attribution metadata, FAQ sections, and structured headings to increase citation probability in LLM responses.',
        impact: 5,
        effort: 'medium',
        timeframe: '30–60 days',
      },
      {
        id: 'sc-2',
        priority: 'high',
        channel: 'editorial',
        action: 'Diversify outlet footprint',
        detail: 'Current mentions are concentrated in 2 outlets. Brief 5 new sector-relevant journalists with an exclusive data angle or forward-looking prediction piece before Q3.',
        impact: 4,
        effort: 'medium',
        timeframe: '30 days',
      },
      {
        id: 'sc-3',
        priority: 'medium',
        channel: 'social',
        action: 'Launch a weekly short-form video series',
        detail: 'Short-form video (60–90s) consistently outperforms text posts 3:1 on LinkedIn. A weekly "CEO lens" format compounds follower growth and engagement rate over 90 days.',
        impact: 4,
        effort: 'medium',
        timeframe: '2 weeks to start',
      },
      {
        id: 'sc-4',
        priority: 'medium',
        channel: 'seo',
        action: 'Claim and complete third-party profiles',
        detail: 'Wikipedia, Crunchbase, and Bloomberg profiles are incomplete or unverified. Completing these adds authoritative backlinks and improves branded query results with richer snippets.',
        impact: 3,
        effort: 'low',
        timeframe: '1–2 weeks',
      },
      {
        id: 'sc-5',
        priority: 'low',
        channel: 'ai',
        action: 'Add Person schema markup to bio pages',
        detail: 'Structured data (schema.org/Person) on the company website and owned properties helps AI models extract correct attribution when generating executive summaries.',
        impact: 3,
        effort: 'low',
        timeframe: '1 week',
      },
    ],
    newsItems: [
      { title: 'Acme Corp CEO on the future of enterprise AI', outlet: 'TechCrunch', date: '2025-04-10', sentiment: 'positive', url: '#' },
      { title: 'Sarah Chen named to Forbes 50 over 50', outlet: 'Forbes', date: '2025-03-28', sentiment: 'positive', url: '#' },
      { title: 'Acme Q1 results disappoint; CEO responds', outlet: 'FT', date: '2025-03-15', sentiment: 'neutral', url: '#' },
    ],
  },
  {
    id: 'marcus-webb',
    name: 'Marcus Webb',
    title: 'Chief Financial Officer',
    company: 'Acme Corp',
    avatar: 'MW',
    overall: 41,
    overallDelta: -1,
    status: 'Needs work',
    summary: 'Limited visibility across all channels. Priority is establishing a consistent LinkedIn presence and building owned content to anchor SEO and AI citations. Strong speaking opportunities being missed.',
    social: {
      score: 38,
      delta: -1,
      metrics: [
        { label: 'Followers (LinkedIn + X)', value: '9.1K' },
        { label: 'Avg engagement rate', value: '1.2%' },
        { label: 'Post frequency', value: '1× / week' },
        { label: 'Share of voice vs peers', value: '6%' },
      ],
      trend: [42, 41, 40, 39, 39, 38],
    },
    editorial: {
      score: 44,
      delta: 0,
      metrics: [
        { label: 'Mentions (90 days)', value: '7' },
        { label: 'Sentiment', value: '60% positive' },
        { label: 'Unique outlets', value: '3' },
        { label: 'Tier-1 placements', value: '0' },
      ],
      trend: [44, 44, 45, 44, 43, 44],
    },
    ai: {
      score: 29,
      delta: -4,
      metrics: [
        { label: 'Overall visibility', value: 'Low' },
        { label: 'Cited in AI answers', value: '3 responses' },
        { label: 'Relevant queries surfaced', value: '31%' },
        { label: 'Context accuracy', value: '55%' },
      ],
      trend: [38, 36, 34, 32, 31, 29],
    },
    seo: {
      score: 52,
      delta: 1,
      metrics: [
        { label: 'Name search ranking', value: 'Page 2' },
        { label: 'Quality backlinks', value: '61' },
        { label: 'Branded queries / mo', value: '14' },
        { label: 'Domain authority mentions', value: '48 DA avg' },
      ],
      trend: [49, 50, 50, 51, 51, 52],
    },
    recommendations: [
      {
        id: 'mw-1',
        priority: 'high',
        channel: 'social',
        action: 'Establish a 3× weekly LinkedIn cadence',
        detail: 'Currently posting once a week with very low engagement. Mix financial insight posts, company news commentary, and personal perspective. Use a ghost-writing arrangement if needed — consistency beats perfection.',
        impact: 5,
        effort: 'medium',
        timeframe: '2 weeks to start',
      },
      {
        id: 'mw-2',
        priority: 'high',
        channel: 'seo',
        action: 'Create an owned CFO content hub',
        detail: 'No dedicated content hub exists. A quarterly financial commentary series on the company blog generates backlinks, seeds AI citations, and builds organic search ranking for branded queries.',
        impact: 5,
        effort: 'high',
        timeframe: '30–45 days',
      },
      {
        id: 'mw-3',
        priority: 'high',
        channel: 'ai',
        action: 'Seed AI models with structured biography data',
        detail: 'AI visibility is critically low. Submit accurate biography, career history, and expertise tags to Wikidata, LinkedIn "About" section, and sector databases. AI models will improve citation accuracy within 90 days.',
        impact: 4,
        effort: 'low',
        timeframe: '1–2 weeks',
      },
      {
        id: 'mw-4',
        priority: 'medium',
        channel: 'editorial',
        action: 'Pitch investor and finance press',
        detail: 'CFO visibility in financial media (FT, Bloomberg, Investor Relations publications) drives credibility with institutional audiences. Target 1 placed op-ed and 2 media comment quotes per month.',
        impact: 4,
        effort: 'medium',
        timeframe: '30 days',
      },
    ],
    newsItems: [
      { title: 'Acme Corp CFO outlines capital allocation strategy', outlet: 'Bloomberg', date: '2025-03-20', sentiment: 'neutral', url: '#' },
      { title: 'CFO compensation at mid-cap tech firms', outlet: 'WSJ', date: '2025-02-14', sentiment: 'neutral', url: '#' },
    ],
  },
  {
    id: 'priya-nair',
    name: 'Priya Nair',
    title: 'Chief Technology Officer',
    company: 'Acme Corp',
    avatar: 'PN',
    overall: 57,
    overallDelta: 6,
    status: 'Developing',
    summary: 'Exceptional social following and AI search presence. SEO and editorial coverage are underdeveloped relative to social reach — a strong foundation ready to be amplified into broader earned media.',
    social: {
      score: 83,
      delta: 12,
      metrics: [
        { label: 'Followers (LinkedIn + X)', value: '91.4K' },
        { label: 'Avg engagement rate', value: '5.1%' },
        { label: 'Post frequency', value: '6× / week' },
        { label: 'Share of voice vs peers', value: '44%' },
      ],
      trend: [64, 68, 72, 76, 79, 83],
    },
    editorial: {
      score: 49,
      delta: 2,
      metrics: [
        { label: 'Mentions (90 days)', value: '15' },
        { label: 'Sentiment', value: '80% positive' },
        { label: 'Unique outlets', value: '6' },
        { label: 'Tier-1 placements', value: '2' },
      ],
      trend: [43, 44, 46, 46, 48, 49],
    },
    ai: {
      score: 61,
      delta: 6,
      metrics: [
        { label: 'Overall visibility', value: 'Strong' },
        { label: 'Cited in AI answers', value: '27 responses' },
        { label: 'Relevant queries surfaced', value: '79%' },
        { label: 'Context accuracy', value: '88%' },
      ],
      trend: [48, 51, 54, 57, 58, 61],
    },
    seo: {
      score: 34,
      delta: -3,
      metrics: [
        { label: 'Name search ranking', value: 'Page 3+' },
        { label: 'Quality backlinks', value: '29' },
        { label: 'Branded queries / mo', value: '9' },
        { label: 'Domain authority mentions', value: '38 DA avg' },
      ],
      trend: [40, 39, 38, 37, 35, 34],
    },
    recommendations: [
      {
        id: 'pn-1',
        priority: 'high',
        channel: 'seo',
        action: 'Convert social reach into backlinks',
        detail: 'High social engagement is not translating to inbound links. Repurpose top-performing LinkedIn posts into indexable long-form blog content, then distribute via outreach to drive referral traffic and domain authority.',
        impact: 5,
        effort: 'medium',
        timeframe: '30–60 days',
      },
      {
        id: 'pn-2',
        priority: 'high',
        channel: 'editorial',
        action: 'Target technology and sector press with a bylined piece',
        detail: 'Strong AI search presence confirms topic authority. Convert this into editorial placements in Wired, MIT Technology Review, and sector verticals — pitch a bylined piece on an emerging technology trend.',
        impact: 4,
        effort: 'medium',
        timeframe: '30 days',
      },
      {
        id: 'pn-3',
        priority: 'medium',
        channel: 'seo',
        action: 'Build a speaker-profile backlink network',
        detail: 'Conference profiles, podcast show notes, and panel event pages generate quality authority backlinks. Audit all existing speaking appearances and ensure they link to a consistent canonical bio URL.',
        impact: 4,
        effort: 'low',
        timeframe: '2 weeks',
      },
      {
        id: 'pn-4',
        priority: 'medium',
        channel: 'social',
        action: 'Cross-post to X for journalist amplification',
        detail: 'LinkedIn performance is exceptional but X presence is minimal. Repurposing content with platform-native formatting extends reach to journalists, analysts, and investors who primarily use X.',
        impact: 3,
        effort: 'low',
        timeframe: '1 week',
      },
      {
        id: 'pn-5',
        priority: 'low',
        channel: 'editorial',
        action: 'Develop a recurring industry column',
        detail: 'A monthly column in a technology publication compounds editorial mentions, provides SEO-relevant content, and builds long-term authority positioning that AI models will begin to reference.',
        impact: 3,
        effort: 'high',
        timeframe: '60–90 days',
      },
    ],
    newsItems: [
      { title: 'Priya Nair on why AI infrastructure is the new competitive moat', outlet: 'Wired', date: '2025-04-08', sentiment: 'positive', url: '#' },
      { title: 'Top CTOs reshaping enterprise tech in 2025', outlet: 'MIT Tech Review', date: '2025-03-30', sentiment: 'positive', url: '#' },
      { title: 'Acme platform outage: CTO addresses engineering team', outlet: 'The Register', date: '2025-03-05', sentiment: 'negative', url: '#' },
    ],
  },
]

export function getExec(id: string) {
  return executives.find(e => e.id === id) ?? executives[0]
}

export const channelMeta = {
  social:    { label: 'Social media',       color: '#2563FF', bg: 'rgba(37,99,255,0.12)',   pill: 'pill-social' },
  editorial: { label: 'Editorial coverage', color: '#7C3AED', bg: 'rgba(124,58,237,0.12)', pill: 'pill-editorial' },
  ai:        { label: 'AI search',          color: '#00C9A7', bg: 'rgba(0,201,167,0.12)',  pill: 'pill-ai' },
  seo:       { label: 'SEO presence',       color: '#F59E0B', bg: 'rgba(245,158,11,0.12)', pill: 'pill-seo' },
}
