import type { Analytics, Post, PostAnalytics } from './types'

export class AnalyticsManager {
  private analytics: Map<string, Analytics> = new Map()

  constructor() {}

  generateMockAnalytics(platform: string, startDate: Date, endDate: Date): Analytics {
    const impressions = Math.floor(Math.random() * 10000) + 1000
    const reach = Math.floor(Math.random() * 5000) + 500
    const engagement = Math.floor(Math.random() * 1000) + 100
    const clicks = Math.floor(Math.random() * 500) + 50
    const likes = Math.floor(Math.random() * 300) + 30
    const shares = Math.floor(Math.random() * 100) + 10
    const comments = Math.floor(Math.random() * 80) + 8

    const analytics: Analytics = {
      platform,
      dateRange: { start: startDate, end: endDate },
      metrics: {
        impressions,
        reach,
        engagement,
        clicks,
        likes,
        shares,
        comments,
        followers: Math.floor(Math.random() * 5000) + 1000,
        following: Math.floor(Math.random() * 1000) + 100,
        posts: Math.floor(Math.random() * 50) + 10
      },
      topPosts: this.generateMockPosts(3),
      engagementRate: `${((engagement / reach) * 100).toFixed(2)}%`,
      growth: {
        followers: Math.floor(Math.random() * 100) - 50,
        engagement: Math.floor(Math.random() * 20) - 10
      }
    }

    return analytics
  }

  private generateMockPosts(count: number): Post[] {
    const posts: Post[] = []
    const platforms = ['Twitter', 'LinkedIn', 'Instagram', 'Facebook', 'TikTok']
    
    for (let i = 0; i < count; i++) {
      const platformName = platforms[Math.floor(Math.random() * platforms.length)]
      const mockAnalytics: PostAnalytics = {
        impressions: Math.floor(Math.random() * 5000) + 500,
        reach: Math.floor(Math.random() * 3000) + 300,
        engagement: Math.floor(Math.random() * 500) + 50,
        clicks: Math.floor(Math.random() * 200) + 20,
        likes: Math.floor(Math.random() * 150) + 15,
        shares: Math.floor(Math.random() * 50) + 5,
        comments: Math.floor(Math.random() * 40) + 4,
        engagementRate: `${(Math.random() * 15 + 1).toFixed(2)}%`
      }

      posts.push({
        id: `post_${Date.now()}_${i}`,
        content: `Sample post content ${i + 1}`,
        platform: { id: platformName.toLowerCase(), name: platformName, connected: true },
        type: 'text',
        status: 'published',
        publishedAt: new Date(Date.now() - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000)),
        analytics: mockAnalytics
      })
    }

    return posts
  }

  calculateEngagementRate(analytics: PostAnalytics): string {
    const rate = (analytics.engagement / analytics.reach) * 100
    return `${rate.toFixed(2)}%`
  }

  calculateGrowthRate(current: number, previous: number): string {
    if (previous === 0) return '0%'
    const growth = ((current - previous) / previous) * 100
    return `${growth.toFixed(1)}%`
  }

  getBestPerformingContent(platform: string, posts: Post[]): Post[] {
    return posts
      .filter(post => post.platform.name.toLowerCase() === platform.toLowerCase() && post.analytics)
      .sort((a, b) => {
        const engagementA = a.analytics?.engagementRate ? parseFloat(a.analytics.engagementRate.replace('%', '')) : 0
        const engagementB = b.analytics?.engagementRate ? parseFloat(b.analytics.engagementRate.replace('%', '')) : 0
        return engagementB - engagementA
      })
      .slice(0, 5)
  }

  getAudienceInsights(analytics: Analytics) {
    const { metrics } = analytics
    const engagementRate = parseFloat(analytics.engagementRate.replace('%', ''))
    
    return {
      totalReach: metrics.reach,
      totalImpressions: metrics.impressions,
      engagementRate: analytics.engagementRate,
      audienceQuality: engagementRate > 5 ? 'High' : engagementRate > 2 ? 'Medium' : 'Low',
      optimalPostingTimes: this.getOptimalPostingTimes(analytics.platform),
      contentPerformance: {
        bestContentType: this.getBestContentType(analytics.platform),
        averageEngagement: metrics.engagement,
        topHashtags: this.getTopHashtags(analytics.platform)
      }
    }
  }

  private getOptimalPostingTimes(platform: string): string[] {
    const times: Record<string, string[]> = {
      twitter: ['9:00 AM', '12:00 PM', '3:00 PM', '6:00 PM'],
      linkedin: ['8:00 AM', '12:00 PM', '5:00 PM'],
      facebook: ['9:00 AM', '1:00 PM', '3:00 PM'],
      instagram: ['11:00 AM', '2:00 PM', '7:00 PM'],
      tiktok: ['6:00 AM', '10:00 AM', '7:00 PM', '9:00 PM']
    }
    
    return times[platform.toLowerCase()] || ['12:00 PM']
  }

  private getBestContentType(platform: string): string {
    const types: Record<string, string> = {
      twitter: 'Short text with hashtags',
      linkedin: 'Professional long-form content',
      instagram: 'Visual content with stories',
      facebook: 'Mixed media posts',
      tiktok: 'Short-form video content'
    }
    
    return types[platform.toLowerCase()] || 'Text content'
  }

  private getTopHashtags(platform: string): string[] {
    const hashtags: Record<string, string[]> = {
      twitter: ['#trending', '#news', '#update', '#insights'],
      linkedin: ['#professional', '#industry', '#leadership', '#innovation'],
      instagram: ['#photooftheday', '#instagood', '#instadaily', '#love'],
      facebook: ['#facebook', '#community', '#social', '#connect'],
      tiktok: ['#fyp', '#viral', '#trending', '#dance']
    }
    
    return hashtags[platform.toLowerCase()] || ['#content']
  }

  generateReport(analytics: Analytics): string {
    const { platform, dateRange, metrics, engagementRate } = analytics
    const insights = this.getAudienceInsights(analytics)
    
    return `
# Social Media Analytics Report
**Platform:** ${platform}
**Period:** ${dateRange.start.toDateString()} - ${dateRange.end.toDateString()}
**Generated:** ${new Date().toDateString()}

## Key Metrics
- **Impressions:** ${metrics.impressions.toLocaleString()}
- **Reach:** ${metrics.reach.toLocaleString()}
- **Engagement Rate:** ${engagementRate}
- **Total Interactions:** ${(metrics.likes + metrics.shares + metrics.comments).toLocaleString()}

## Audience Insights
- **Audience Quality:** ${insights.audienceQuality}
- **Total Reach:** ${insights.totalReach.toLocaleString()}
- **Content Performance:** ${insights.contentPerformance.bestContentType}

## Recommendations
- Post during optimal times: ${insights.optimalPostingTimes.join(', ')}
- Focus on ${this.getBestContentType(platform).toLowerCase()}
- Use trending hashtags: ${insights.contentPerformance.topHashtags.slice(0, 3).join(', ')}

## Growth Summary
- Follower Growth: ${analytics.growth.followers > 0 ? '+' : ''}${analytics.growth.followers}
- Engagement Growth: ${analytics.growth.engagement > 0 ? '+' : ''}${analytics.growth.engagement}
`
  }

  exportAnalyticsToCSV(analytics: Analytics): string {
    const headers = ['Metric', 'Value', 'Date']
    const rows = [headers.join(',')]

    const metrics = [
      ['Impressions', analytics.metrics.impressions],
      ['Reach', analytics.metrics.reach],
      ['Engagement', analytics.metrics.engagement],
      ['Clicks', analytics.metrics.clicks],
      ['Likes', analytics.metrics.likes],
      ['Shares', analytics.metrics.shares],
      ['Comments', analytics.metrics.comments],
      ['Followers', analytics.metrics.followers]
    ]

    metrics.forEach(([metric, value]) => {
      rows.push(`${metric},${value},${new Date().toISOString().split('T')[0]}`)
    })

    return rows.join('\n')
  }
}