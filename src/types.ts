export interface Post {
  id: string
  content: string
  platform: Platform
  type: 'text' | 'image' | 'video' | 'carousel' | 'story'
  status: 'draft' | 'scheduled' | 'published' | 'failed'
  scheduledFor?: Date
  publishedAt?: Date
  tags?: string[]
  hashtags?: string[]
  mentions?: string[]
  mediaUrls?: string[]
  analytics?: PostAnalytics
}

export interface Platform {
  id: string
  name: string
  connected: boolean
  credentials?: PlatformCredentials
}

export interface PlatformCredentials {
  apiKey?: string
  apiSecret?: string
  accessToken?: string
  refreshToken?: string
}

export interface ContentCalendar {
  posts: Post[]
  dateRange: {
    start: Date
    end: Date
  }
  platforms: string[]
}

export interface PostAnalytics {
  impressions: number
  reach: number
  engagement: number
  clicks: number
  likes: number
  shares: number
  comments: number
  engagementRate: string
}

export interface SocialComment {
  id: string
  postId: string
  platform: string
  author: string
  content: string
  timestamp: Date
  sentiment: 'positive' | 'negative' | 'neutral'
  replyTo?: string
}

export interface Analytics {
  platform: string
  dateRange: {
    start: Date
    end: Date
  }
  metrics: {
    impressions: number
    reach: number
    engagement: number
    clicks: number
    likes: number
    shares: number
    comments: number
    followers: number
    following: number
    posts: number
  }
  topPosts: Post[]
  engagementRate: string
  growth: {
    followers: number
    engagement: number
  }
}

export interface ContentGenerationOptions {
  topic: string
  platform: Platform
  tone: 'professional' | 'casual' | 'humorous' | 'inspirational'
  length: 'short' | 'medium' | 'long'
  includeHashtags: boolean
  includeEmojis: boolean
  targetAudience?: string
  brandVoice?: string
}

export interface SchedulePostOptions {
  content: string
  platform: Platform
  type: 'text' | 'image' | 'video' | 'carousel' | 'story'
  scheduledFor?: Date
  tags?: string[]
  hashtags?: string[]
  mentions?: string[]
  mediaUrls?: string[]
}

export interface SocialMention {
  id: string
  platform: string
  content: string
  author: string
  timestamp: Date
  sentiment: 'positive' | 'negative' | 'neutral'
  keywords: string[]
  url?: string
}

export interface MediaUploadOptions {
  file: Buffer | string
  filename: string
  contentType: string
  platform: Platform
}

export interface MediaUploadResult {
  url: string
  mediaId: string
  platform: string
}