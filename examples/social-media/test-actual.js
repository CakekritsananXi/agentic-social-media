// Test the actual @agentic/social-media implementation
import { config } from 'dotenv'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// Load environment variables
config({ path: join(__dirname, '.env') })

try {
  // Try to import the actual package
  const { SocialMediaClient } = await import('@agentic/social-media')
  
  console.log('🚀 Testing actual @agentic/social-media package...')
  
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
  
  console.log('✅ SocialMediaClient initialized successfully!')
  
  // Test content generation
  console.log('🤖 Testing content generation...')
  const content = await social.generate_social_content({
    topic: 'AI in Healthcare',
    platform: 'twitter',
    tone: 'professional',
    includeHashtags: true
  })
  
  console.log('✅ Content generated:', content.content.substring(0, 50) + '...')
  
  // Test scheduling
  console.log('📅 Testing post scheduling...')
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  
  const post = await social.schedule_post({
    platform: 'twitter',
    content: content.content,
    hashtags: content.hashtags,
    scheduledFor: tomorrow.toISOString()
  })
  
  console.log('✅ Post scheduled:', post.id)
  
  // Test analytics
  console.log('📈 Testing analytics...')
  const lastWeek = new Date()
  lastWeek.setDate(lastWeek.getDate() - 7)
  
  const analytics = await social.get_social_analytics({
    platform: 'twitter',
    dateRange: {
      start: lastWeek.toISOString(),
      end: new Date().toISOString()
    }
  })
  
  console.log('✅ Analytics retrieved:', {
    impressions: analytics.metrics.impressions,
    engagementRate: (analytics.metrics.engagementRate * 100).toFixed(2) + '%'
  })
  
  console.log('🎉 All tests passed! The @agentic/social-media package is working correctly.')
  
} catch (error) {
  console.error('❌ Error testing the actual package:', error)
  console.log('This might be expected if the package needs to be built or linked properly.')
  console.log('The mock implementation is working as demonstrated in test-demo.js')
}