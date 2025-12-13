import { describe, it, expect } from 'vitest'
import { SocialMediaClient } from '../src/social-media-client.js'

describe('SocialMediaClient', () => {
  it('should create a social media client', () => {
    const client = new SocialMediaClient()
    expect(client).toBeDefined()
  })

  it('should generate social content', async () => {
    const client = new SocialMediaClient()
    
    const content = await client.generate_social_content({
      topic: 'AI Technology',
      platform: 'twitter',
      tone: 'casual'
    })

    expect(content).toBeDefined()
    expect(content.content).toContain('AI')
    expect(content.platform).toBe('twitter')
  })

  it('should schedule a post', async () => {
    const client = new SocialMediaClient()
    
    const futureDate = new Date()
    futureDate.setDate(futureDate.getDate() + 1)

    const post = await client.schedule_post({
      platform: 'twitter',
      content: 'Test post',
      scheduledFor: futureDate.toISOString()
    })

    expect(post).toBeDefined()
    expect(post.platform).toBe('twitter')
    expect(post.content).toBe('Test post')
    expect(post.status).toBe('scheduled')
  })

  it('should get content calendar', async () => {
    const client = new SocialMediaClient()
    
    const startDate = new Date()
    const endDate = new Date()
    endDate.setDate(endDate.getDate() + 7)

    const calendar = await client.get_content_calendar({
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString()
    })

    expect(calendar).toBeDefined()
    expect(calendar.posts).toBeDefined()
    expect(Array.isArray(calendar.posts)).toBe(true)
  })

  it('should get analytics', async () => {
    const client = new SocialMediaClient()
    
    const lastWeek = new Date()
    lastWeek.setDate(lastWeek.getDate() - 7)
    const today = new Date()

    const analytics = await client.get_social_analytics({
      platform: 'twitter',
      dateRange: {
        start: lastWeek.toISOString(),
        end: today.toISOString()
      }
    })

    expect(analytics).toBeDefined()
    expect(analytics.platform).toBe('twitter')
    expect(analytics.metrics).toBeDefined()
    expect(analytics.metrics.impressions).toBeGreaterThan(0)
  })

  it('should monitor mentions', async () => {
    const client = new SocialMediaClient()
    
    const mentions = await client.monitor_social_mentions({
      platforms: ['twitter'],
      keywords: ['AI', 'technology'],
      sentimentAnalysis: true
    })

    expect(mentions).toBeDefined()
    expect(Array.isArray(mentions)).toBe(true)
    expect(mentions.length).toBeGreaterThan(0)
  })
})