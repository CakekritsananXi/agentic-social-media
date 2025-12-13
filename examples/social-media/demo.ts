import 'dotenv/config'

import { SocialMediaClient } from '@agentic/social-media'

/**
 * This example demonstrates how to use the Social Media Management Tool
 * to schedule posts, generate content, and analyze performance across
 * multiple social media platforms.
 */

async function main() {
  console.log('🚀 Starting Social Media Management Demo...\n')

  // Initialize the social media client
  const social = new SocialMediaClient({
    twitter: {
      apiKey: process.env.TWITTER_API_KEY!,
      apiSecret: process.env.TWITTER_API_SECRET!,
      accessToken: process.env.TWITTER_ACCESS_TOKEN!,
      accessSecret: process.env.TWITTER_ACCESS_SECRET!
    },
    linkedin: {
      clientId: process.env.LINKEDIN_CLIENT_ID!,
      clientSecret: process.env.LINKEDIN_CLIENT_SECRET!,
      accessToken: process.env.LINKEDIN_ACCESS_TOKEN!
    },
    facebook: {
      appId: process.env.FACEBOOK_APP_ID!,
      appSecret: process.env.FACEBOOK_APP_SECRET!,
      accessToken: process.env.FACEBOOK_ACCESS_TOKEN!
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
  console.log('Twitter content generated:', twitterContent)

  const linkedinContent = await social.generate_social_content({
    topic: 'Digital Transformation Strategies',
    platform: 'linkedin',
    tone: 'professional',
    length: 'medium',
    includeHashtags: true
  })
  console.log('LinkedIn content generated:', linkedinContent)

  // 2. Schedule posts for different times
  console.log('\n📅 Scheduling posts...')
  
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  tomorrow.setHours(10, 0, 0, 0)

  const nextWeek = new Date()
  nextWeek.setDate(nextWeek.getDate() + 7)
  nextWeek.setHours(14, 30, 0, 0)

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
  console.log('Twitter post scheduled:', twitterPost.id)

  const linkedinPost = await social.schedule_post({
    platform: 'linkedin',
    content: linkedinContent.content,
    hashtags: linkedinContent.hashtags,
    scheduledFor: nextWeek.toISOString(),
    contentType: 'text',
    schedulingOptions: {
      bestTimeToPost: true,
      timezone: 'America/New_York'
    }
  })
  console.log('LinkedIn post scheduled:', linkedinPost.id)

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
  
  console.log(`Found ${calendar.posts.length} scheduled posts`)
  calendar.posts.forEach(post => {
    console.log(`- ${post.platform}: ${post.content.substring(0, 50)}... (${post.status})`)
  })

  // 4. Monitor social mentions
  console.log('\n👂 Monitoring social mentions...')
  
  const mentions = await social.monitor_social_mentions({
    platforms: ['twitter', 'linkedin'],
    keywords: ['AI', 'Artificial Intelligence', 'Digital Transformation'],
    sentimentAnalysis: true
  })
  
  console.log(`Found ${mentions.length} mentions`)
  mentions.slice(0, 3).forEach(comment => {
    console.log(`- ${comment.platform} @${comment.author}: ${comment.content.substring(0, 60)}... (${comment.sentiment})`)
  })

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
  
  console.log('Twitter Analytics:')
  console.log(`- Impressions: ${twitterAnalytics.metrics.impressions.toLocaleString()}`)
  console.log(`- Engagement Rate: ${(twitterAnalytics.metrics.engagementRate * 100).toFixed(2)}%`)
  console.log(`- Clicks: ${twitterAnalytics.metrics.clicks.toLocaleString()}`)

  // 6. Upload media content
  console.log('\n📤 Uploading media content...')
  
  const mediaUpload = await social.upload_media_content({
    platform: 'instagram',
    mediaType: 'image',
    mediaUrl: 'https://example.com/product-launch.jpg',
    altText: 'Product launch event showcasing new AI features'
  })
  
  console.log('Media uploaded:', mediaUpload.mediaId)

  console.log('\n✅ Social Media Management Demo completed successfully!')
  console.log('\n📋 Summary:')
  console.log('- Generated AI content for Twitter and LinkedIn')
  console.log('- Scheduled 2 posts with optimal timing')
  console.log(`- Retrieved content calendar with ${calendar.posts.length} posts`)
  console.log(`- Monitored ${mentions.length} social mentions`)
  console.log('- Retrieved analytics data')
  console.log('- Uploaded media content')
}

// Run the demo
main().catch(error => {
  console.error('❌ Error running social media demo:', error)
  process.exit(1)
})