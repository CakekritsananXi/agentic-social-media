import type { Post, ContentCalendar, Platform } from './types'

export class ContentCalendarManager {
  private posts: Post[] = []

  constructor(posts: Post[] = []) {
    this.posts = posts
  }

  addPost(post: Post): void {
    this.posts.push(post)
  }

  removePost(postId: string): boolean {
    const initialLength = this.posts.length
    this.posts = this.posts.filter(post => post.id !== postId)
    return this.posts.length < initialLength
  }

  getUpcomingPosts(days = 7): Post[] {
    const now = new Date()
    const futureDate = new Date(now.getTime() + days * 24 * 60 * 60 * 1000)
    
    return this.posts.filter(post => {
      const postDate = post.scheduledFor || post.publishedAt
      return postDate && postDate > now && postDate <= futureDate
    }).sort((a, b) => {
      const dateA = a.scheduledFor || a.publishedAt
      const dateB = b.scheduledFor || b.publishedAt
      return dateA!.getTime() - dateB!.getTime()
    })
  }

  getPostsByPlatform(platform: string): Post[] {
    return this.posts.filter(post => post.platform.name.toLowerCase() === platform.toLowerCase())
  }

  getPostsByStatus(status: Post['status']): Post[] {
    return this.posts.filter(post => post.status === status)
  }

  getBestTimeToPost(platform: string): string[] {
    const bestTimes: Record<string, string[]> = {
      twitter: ['9:00 AM', '12:00 PM', '3:00 PM', '6:00 PM'],
      linkedin: ['8:00 AM', '12:00 PM', '5:00 PM'],
      facebook: ['9:00 AM', '1:00 PM', '3:00 PM'],
      instagram: ['11:00 AM', '2:00 PM', '7:00 PM'],
      tiktok: ['6:00 AM', '10:00 AM', '7:00 PM', '9:00 PM']
    }

    return bestTimes[platform.toLowerCase()] || ['12:00 PM']
  }

  suggestPostTimes(platform: string, count = 3): Date[] {
    const bestTimes = this.getBestTimeToPost(platform)
    const suggestions: Date[] = []
    const now = new Date()

    for (let i = 0; i < count; i++) {
      const date = new Date(now.getTime() + (i + 1) * 24 * 60 * 60 * 1000)
      const randomTime = bestTimes[Math.floor(Math.random() * bestTimes.length)]
      const [hours, minutes] = randomTime.split(':').map(Number)
      
      date.setHours(hours, minutes, 0, 0)
      suggestions.push(date)
    }

    return suggestions
  }

  generateContentCalendar(startDate: Date, endDate: Date, platforms?: string[]): ContentCalendar {
    const filteredPosts = this.posts.filter(post => {
      const postDate = post.scheduledFor || post.publishedAt
      if (!postDate) return false
      
      const isInDateRange = postDate >= startDate && postDate <= endDate
      const isOnPlatform = !platforms || platforms.length === 0 || platforms.includes(post.platform.name.toLowerCase())
      
      return isInDateRange && isOnPlatform
    })

    return {
      posts: filteredPosts,
      dateRange: { start: startDate, end: endDate },
      platforms: platforms || ['twitter', 'linkedin', 'facebook', 'instagram', 'tiktok']
    }
  }

  getContentGaps(platform: string, startDate: Date, endDate: Date): Date[] {
    const platformPosts = this.getPostsByPlatform(platform)
    const dateRange = endDate.getTime() - startDate.getTime()
    const daysInRange = Math.ceil(dateRange / (24 * 60 * 60 * 1000))
    
    const postingDays = new Set(
      platformPosts
        .filter(post => {
          const postDate = post.scheduledFor || post.publishedAt
          return postDate && postDate >= startDate && postDate <= endDate
        })
        .map(post => {
          const date = new Date(post.scheduledFor || post.publishedAt!)
          return date.toDateString()
        })
    )

    const gaps: Date[] = []
    for (let i = 0; i < daysInRange; i++) {
      const currentDate = new Date(startDate.getTime() + i * 24 * 60 * 60 * 1000)
      if (!postingDays.has(currentDate.toDateString())) {
        gaps.push(currentDate)
      }
    }

    return gaps
  }

  exportToCSV(calendar: ContentCalendar): string {
    const headers = ['Date', 'Platform', 'Content', 'Type', 'Status', 'Tags', 'Hashtags']
    const rows = [headers.join(',')]

    calendar.posts.forEach(post => {
      const date = (post.scheduledFor || post.publishedAt)?.toISOString().split('T')[0] || ''
      const row = [
        date,
        post.platform.name,
        `"${post.content.replace(/"/g, '""')}"`,
        post.type,
        post.status,
        post.tags?.join(';') || '',
        post.hashtags?.join(';') || ''
      ]
      rows.push(row.join(','))
    })

    return rows.join('\n')
  }
}