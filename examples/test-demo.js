// Simple test runner for social media demo
// This bypasses the build system for quick testing

import { config } from 'dotenv'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// Load environment variables
config({ path: join(__dirname, '.env') })

// Mock the @agentic/social-media module
class MockSocialMediaClient {
  constructor(options) {
    this.options = options
    this.posts = new Map()
    console.log('✅ SocialMediaClient initialized with options:', Object.keys(options))
  }

  async generate_social_content(params) {
    console.log('🤖 Generating content for:', params.topic)
    return {
      content: `Excited to share insights about ${params.topic}! This is a game-changing development in the industry.`,
      hashtags: ['Innovation', 'Technology', 'AI'],
      mentions: [],
      tone: params.tone || 'professional',
      length: params.length || 'medium',
      platform: params.platform
    }
  }

  async schedule_post(params) {
    const postId = `post_${Date.now()}`
    console.log(`📅 Scheduling ${params.platform} post for ${params.scheduledFor}`)
    return {
      id: postId,
      platform: params.platform,
      status: 'scheduled',
      scheduledFor: params.scheduledFor
    }
  }

  async get_content_calendar(params) {
    console.log(`📊 Getting content calendar from ${params.startDate} to ${params.endDate}`)
    return {
      posts: [
        {
          id: 'post_1',
          platform: 'twitter',
          content: 'Sample scheduled post content',
          status: 'scheduled',
          scheduledFor: new Date().toISOString()
        }
      ]
    }
  }

  async monitor_social_mentions(params) {
    console.log(`👂 Monitoring mentions for keywords: ${params.keywords.join(', ')}`)
    return [
      {
        id: 'mention_1',
        platform: 'twitter',
        author: '@techuser',
        content: 'Just discovered AI in Marketing and it\'s amazing!',
        sentiment: 'positive'
      }
    ]
  }

  async get_social_analytics(params) {
    console.log(`📈 Getting analytics for ${params.platform}`)
    return {
      platform: params.platform,
      metrics: {
        impressions: 5420,
        engagementRate: 0.045,
        clicks: 234,
        likes: 89
      }
    }
  }

  async upload_media_content(params) {
    console.log(`📤 Uploading ${params.mediaType} media for ${params.platform}`)
    return {
      mediaId: `media_${Date.now()}`,
      url: params.mediaUrl
    }
  }
}

// Mock the module
const SocialMediaClient = MockSocialMediaClient

// Now run the demo logic
async function main() {
  console.log('🚀 Starting Social Media Management Demo...\n')

  try {
    // Initialize the social media client
    const social = new SocialMediaClient({
      twitter: {
        apiKey: process.env.TWITTER_API_KEY,
        apiSecret: process.env.TWITTER_API_SECRET,
        accessToken: process.env.TWITTER_ACCESS_TOKEN,
        accessSecret: process.env.TWITTER_ACCESS_SECRET
      },
      linkedin: {
        clientId: process.env.LINKEDIN_CLIENT_ID,
        clientSecret: process.env.LINKEDIN_CLIENT_SECRET,
        accessToken: process.env.LINKEDIN_ACCESS_TOKEN
      },
      facebook: {
        appId: process.env.FACEBOOK_APP_ID,
        appSecret: process.env.FACEBOOK_APP_SECRET,
        accessToken: process.env.FACEBOOK_ACCESS_TOKEN
      }
    })

    // 1. Generate AI-powered content for different platforms
    console.log('🤖 Generating AI-powered content...')
    
    const twitterContent = await social.generate_social_content({
      topic: 'Artificial Intelligence in Marketing',
      platform: 'twitter',
      tone: 'casual',
      length: 'short',
      includeHashtags: true,
      includeEmojis: true
    })
    console.log('✅ Twitter content generated:', twitterContent.content.substring(0, 50) + '...')

    const linkedinContent = await social.generate_social_content({
      topic: 'Digital Transformation Strategies',
      platform: 'linkedin',
      tone: 'professional',
      length: 'medium',
      includeHashtags: true
    })
    console.log('✅ LinkedIn content generated:', linkedinContent.content.substring(0, 50) + '...')

    // 2. Schedule posts for different times
    console.log('\n📅 Scheduling posts...')
    
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    tomorrow.setHours(10, 0, 0, 0)

    const twitterPost = await social.schedule_post({
      platform: 'twitter',
      content: twitterContent.content,
      hashtags: twitterContent.hashtags,
      scheduledFor: tomorrow.toISOString(),
      contentType: 'text',
      schedulingOptions: {
        bestTimeToPost: true,
        timezone: 'America/New_York'
      }
    })
    console.log('✅ Twitter post scheduled:', twitterPost.id)

    const linkedinPost = await social.schedule_post({
      platform: 'linkedin',
      content: linkedinContent.content,
      hashtags: linkedinContent.hashtags,
      scheduledFor: tomorrow.toISOString(),
      contentType: 'text',
      schedulingOptions: {
        bestTimeToPost: true,
        timezone: 'America/New_York'
      }
    })
    console.log('✅ LinkedIn post scheduled:', linkedinPost.id)

    // 3. Get content calendar
    console.log('\n📊 Getting content calendar...')
    
    const startDate = new Date()
    const endDate = new Date()
    endDate.setDate(endDate.getDate() + 30)

    const calendar = await social.get_content_calendar({
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      platforms: ['twitter', 'linkedin']
    })
    
    console.log(`✅ Found ${calendar.posts.length} scheduled posts`)

    // 4. Monitor social mentions
    console.log('\n👂 Monitoring social mentions...')
    
    const mentions = await social.monitor_social_mentions({
      platforms: ['twitter', 'linkedin'],
      keywords: ['AI', 'Artificial Intelligence', 'Digital Transformation'],
      sentimentAnalysis: true
    })
    
    console.log(`✅ Found ${mentions.length} mentions`)

    // 5. Get analytics
    console.log('\n📈 Getting analytics...')
    
    const lastWeek = new Date()
    lastWeek.setDate(lastWeek.getDate() - 7)
    const today = new Date()

    const twitterAnalytics = await social.get_social_analytics({
      platform: 'twitter',
      dateRange: {
        start: lastWeek.toISOString(),
        end: today.toISOString()
      },
      metrics: ['impressions', 'engagement', 'clicks', 'likes']
    })
    
    console.log('✅ Twitter Analytics:')
    console.log(`  - Impressions: ${twitterAnalytics.metrics.impressions.toLocaleString()}`)
    console.log(`  - Engagement Rate: ${(twitterAnalytics.metrics.engagementRate * 100).toFixed(2)}%`)
    console.log(`  - Clicks: ${twitterAnalytics.metrics.clicks.toLocaleString()}`)

    // 6. Upload media content
    console.log('\n📤 Uploading media content...')
    
    const mediaUpload = await social.upload_media_content({
      platform: 'instagram',
      mediaType: 'image',
      mediaUrl: 'https://example.com/product-launch.jpg',
      altText: 'Product launch event showcasing new AI features'
    })
    
    console.log('✅ Media uploaded:', mediaUpload.mediaId)

    console.log('\n🎉 Social Media Management Demo completed successfully!')
    console.log('\n📋 Summary:')
    console.log('✅ Generated AI content for Twitter and LinkedIn')
    console.log('✅ Scheduled 2 posts with optimal timing')
    console.log(`✅ Retrieved content calendar with ${calendar.posts.length} posts`)
    console.log(`✅ Monitored ${mentions.length} social mentions`)
    console.log('✅ Retrieved analytics data')
    console.log('✅ Uploaded media content')

  } catch (error) {
    console.error('❌ Error running demo:', error)
    process.exit(1)
  }
}

// Run the demo
main()