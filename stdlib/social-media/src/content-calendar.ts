import { z } from 'zod'
import type { ContentCalendar, Post, Platform } from './types.js'

export class ContentCalendarManager {
  private posts: Map<string, Post> = new Map()

  constructor() {}

  async addPost(post: Post): Promise<string> {
    const postId = post.id || `post_${Date.now()}`
    const postWithId = { ...post, id: postId }
    
    this.posts.set(postId, postWithId)
    return postId
  }

  async updatePost(postId: string, updates: Partial<Post>): Promise<Post | null> {
    const post = this.posts.get(postId)
    if (!post) return null

    const updatedPost = { ...post, ...updates }
    this.posts.set(postId, updatedPost)
    return updatedPost
  }

  async deletePost(postId: string): Promise<boolean> {
    return this.posts.delete(postId)
  }

  async getPost(postId: string): Promise<Post | null> {
    return this.posts.get(postId) || null
  }

  async getScheduledPosts(params: {
    startDate?: Date
    endDate?: Date
    platforms?: Platform[]
    status?: 'draft' | 'scheduled' | 'published' | 'failed'
  } = {}): Promise<Post[]> {
    const posts = Array.from(this.posts.values())
    
    return posts.filter(post => {
      // Filter by date range
      if (params.startDate || params.endDate) {
        const postDate = new Date(post.scheduledFor || post.publishedAt || '')
        if (params.startDate && postDate < params.startDate) return false
        if (params.endDate && postDate > params.endDate) return false
      }

      // Filter by platforms
      if (params.platforms && params.platforms.length > 0) {
        if (!params.platforms.includes(post.platform)) return false
      }

      // Filter by status
      if (params.status && post.status !== params.status) return false

      return true
    })
  }

  async getContentCalendar(params: {
    startDate: string
    endDate: string
    platforms?: Platform[]
  }): Promise<ContentCalendar> {
    const startDate = new Date(params.startDate)
    const endDate = new Date(params.endDate)
    
    const scheduledPosts = await this.getScheduledPosts({
      startDate,
      endDate,
      platforms: params.platforms
    })

    return {
      startDate: params.startDate,
      endDate: params.endDate,
      platforms: params.platforms,
      posts: scheduledPosts
    }
  }

  async getBestPostingTimes(platform: Platform): Promise<string[]> {
    // Based on industry best practices for each platform
    const bestTimes: Record<Platform, string[]> = {
      twitter: ['09:00', '12:00', '15:00', '18:00'],
      linkedin: ['08:00', '12:00', '17:00'],
      instagram: ['11:00', '14:00', '17:00', '20:00'],
      facebook: ['09:00', '13:00', '15:00', '19:00'],
      tiktok: ['10:00', '14:00', '18:00', '21:00']
    }

    return bestTimes[platform] || []
  }

  async optimizeSchedule(posts: Post[]): Promise<Post[]> {
    // Simple scheduling optimization to avoid conflicts
    const platformGroups = new Map<Platform, Post[]>()
    
    // Group posts by platform
    posts.forEach(post => {
      const platform = post.platform
      if (!platformGroups.has(platform)) {
        platformGroups.set(platform, [])
      }
      platformGroups.get(platform)!.push(post)
    })

    // Optimize each platform group
    const optimizedPosts: Post[] = []
    
    for (const [platform, platformPosts] of platformGroups) {
      const bestTimes = await this.getBestPostingTimes(platform)
      
      // Sort posts by priority (scheduled time)
      const sortedPosts = platformPosts.sort((a, b) => {
        const aTime = new Date(a.scheduledFor || a.publishedAt || '').getTime()
        const bTime = new Date(b.scheduledFor || b.publishedAt || '').getTime()
        return aTime - bTime
      })

      // Distribute posts across best times
      sortedPosts.forEach((post, index) => {
        const bestTime = bestTimes[index % bestTimes.length]
        const scheduledDate = new Date(post.scheduledFor || new Date())
        
        // Set time to best posting time
        const [hours, minutes] = bestTime.split(':').map(Number)
        scheduledDate.setHours(hours, minutes, 0, 0)
        
        const optimizedPost = {
          ...post,
          scheduledFor: scheduledDate.toISOString()
        }
        
        optimizedPosts.push(optimizedPost)
      })
    }

    return optimizedPosts
  }

  async getConflicts(): Promise<{ post1: Post; post2: Post; reason: string }[]> {
    const conflicts: { post1: Post; post2: Post; reason: string }[] = []
    const posts = Array.from(this.posts.values())
    
    for (let i = 0; i < posts.length; i++) {
      for (let j = i + 1; j < posts.length; j++) {
        const post1 = posts[i]
        const post2 = posts[j]
        
        // Check for time conflicts on same platform
        if (post1.platform === post2.platform && post1.scheduledFor && post2.scheduledFor) {
          const time1 = new Date(post1.scheduledFor).getTime()
          const time2 = new Date(post2.scheduledFor).getTime()
          const timeDiff = Math.abs(time1 - time2)
          
          // Consider posts within 1 hour as conflicting
          if (timeDiff < 60 * 60 * 1000) {
            conflicts.push({
              post1,
              post2,
              reason: 'Posts scheduled too close together on same platform'
            })
          }
        }
      }
    }
    
    return conflicts
  }
}