export type SearchQuery = {
  text: string
}

export type Citation = { id: number; title: string; source: string; excerpt: string }

export type AIAnswer = {
  summary: string
  bullets: string[]
  citations: Citation[]
  expanded: boolean
}

export type CategoryKey =
  | 'messages'
  | 'files'
  | 'canvases'
  | 'people'
  | 'channels'
  | 'googleDrive'
  | 'github'
  | 'gmail'
  | 'outlook'

export type Category = { key: CategoryKey; label: string; count: number; group: 'slack' | 'connectors' }

export type MessageResult = {
  id: string
  senderName: string
  senderAvatarUrl?: string
  channel: string
  contextLabel?: string
  snippet: string
  timestamp: string
}

export type SearchFilters = {
  in: 'all' | '#proj-beta' | '#feedback-Beta'
  from: 'all' | 'Lisa Zhang' | 'Harry Boone' | 'Jagdeep Das' | 'Lisa Dawson'
  onlyMyChannels: boolean
  includeThreads: boolean
  hasLink: boolean
  hasFile: boolean
}

export type SortKey = 'mostRelevant' | 'newest'

export const initialQuery: SearchQuery = {
  text: 'What is project beta?',
}

export const mockCategories: Category[] = [
  { key: 'messages', label: 'Messages', count: 328, group: 'slack' },
  { key: 'files', label: 'Files', count: 100, group: 'slack' },
  { key: 'canvases', label: 'Canvases', count: 49, group: 'slack' },
  { key: 'people', label: 'People', count: 31, group: 'slack' },
  { key: 'channels', label: 'Channels', count: 14, group: 'slack' },
  { key: 'googleDrive', label: 'Google Drive', count: 9, group: 'connectors' },
  { key: 'github', label: 'GitHub', count: 8, group: 'connectors' },
  { key: 'gmail', label: 'Google Mail', count: 4, group: 'connectors' },
  { key: 'outlook', label: 'Microsoft Outlook', count: 2, group: 'connectors' },
]

export const defaultFilters: SearchFilters = {
  in: 'all',
  from: 'all',
  onlyMyChannels: true,
  includeThreads: true,
  hasLink: false,
  hasFile: false,
}

const baseCitations: Citation[] = [
  {
    id: 1,
    title: 'Kickoff announcement in #proj-beta',
    source: 'Slack message',
    excerpt:
      '“Welcome to #project-beta. Our kickoff is scheduled for Wednesday at 11 AM…”',
  },
  {
    id: 2,
    title: 'Roadmap deep dive notes',
    source: 'Slack message thread',
    excerpt:
      '“Next week’s alignment sync is dedicated to a roadmap deep dive to discuss…”',
  },
]

export const baseAIAnswer: Omit<AIAnswer, 'expanded'> = {
  summary:
    'Project beta is a search project at Slack that aims to enhance search capabilities by combining traditional search results with AI-powered conversational interfaces',
  bullets: [
    'Using LLMs (Large Language Models) to classify responses and rank search results',
    'Building UX patterns for multi-turn, conversational search interactions',
  ],
  citations: baseCitations,
}

export const mockMessageResults: MessageResult[] = [
  {
    id: 'm1',
    senderName: 'Lisa Zhang',
    channel: '#proj-beta',
    snippet:
      'Welcome to #project-beta. Our kickoff is schedule for Wednesday at 11 AM. We’ll drop some pre-read materials in channel the day before, so y’all can prepare...',
    timestamp: 'Today at 11:30 AM',
  },
  {
    id: 'm2',
    senderName: 'Harry Boone',
    channel: '#feedback-Beta',
    contextLabel: 'Thread in #feedback-Beta',
    snippet: "I always wondered why y’all landed on beta!",
    timestamp: 'Today at 11:12 AM',
  },
  {
    id: 'm3',
    senderName: 'Lisa Zhang',
    channel: '#proj-beta',
    snippet: 'As promised, here are some materials we’d like you all to read before tomorrow’s kickoff.',
    timestamp: 'Yesterday at 1:30 PM',
  },
  {
    id: 'm4',
    senderName: 'Jagdeep Das',
    channel: '#feedback-Beta',
    contextLabel: 'Thread in #feedback-Beta',
    snippet: "That’s a great candidate for project gizmo.",
    timestamp: 'Dec 28',
  },
  {
    id: 'm5',
    senderName: 'Lisa Dawson',
    channel: '#feedback-Beta',
    contextLabel: 'Thread in #feedback-Beta',
    snippet: "I always wondered why y’all landed on gizmo!",
    timestamp: 'Dec 28',
  },
]

const resultTimeRank: Record<string, number> = {
  m1: 5,
  m2: 4,
  m3: 3,
  m4: 2,
  m5: 1,
}

function normalize(s: string) {
  return s.trim().toLowerCase()
}

export function performSearch(args: {
  query: string
  filters: SearchFilters
  category: CategoryKey
  sort: SortKey
}): { aiAnswer: AIAnswer; results: MessageResult[] } {
  const query = normalize(args.query)

  const aiAnswer: AIAnswer = {
    ...baseAIAnswer,
    // Keep the feel of “answering the query” without overfitting mock content.
    summary: baseAIAnswer.summary.replace('Project beta', 'Project beta'),
    expanded: false,
  }

  if (args.category !== 'messages') {
    return { aiAnswer, results: [] }
  }

  let results = [...mockMessageResults]

  if (query.length > 0) {
    results = results.filter((r) => {
      const haystack = normalize([r.senderName, r.channel, r.contextLabel ?? '', r.snippet].join(' '))
      return (
        haystack.includes(query) ||
        query.split(/\s+/).some((t) => t && haystack.includes(t))
      )
    })
  }

  if (args.filters.in !== 'all') {
    results = results.filter((r) => r.channel === args.filters.in)
  }

  if (args.filters.from !== 'all') {
    results = results.filter((r) => r.senderName === args.filters.from)
  }

  if (args.filters.onlyMyChannels) {
    const myChannels = new Set(['#proj-beta', '#feedback-Beta'])
    results = results.filter((r) => myChannels.has(r.channel))
  }

  if (!args.filters.includeThreads) {
    results = results.filter((r) => !r.contextLabel)
  }

  if (args.filters.hasLink) {
    results = results.filter((r) => {
      const snip = normalize(r.snippet)
      return snip.includes('http') || snip.includes('here')
    })
  }

  if (args.filters.hasFile) {
    results = results.filter((r) => {
      const snip = normalize(r.snippet)
      return snip.includes('materials') || snip.includes('pdf')
    })
  }

  if (args.sort === 'newest') {
    results.sort((a, b) => (resultTimeRank[b.id] ?? 0) - (resultTimeRank[a.id] ?? 0))
  } else {
    // mostRelevant = original ordering
    const relevanceRank = new Map(mockMessageResults.map((r, idx) => [r.id, idx]))
    results.sort((a, b) => (relevanceRank.get(a.id) ?? 999) - (relevanceRank.get(b.id) ?? 999))
  }

  return { aiAnswer, results }
}

