import { SocialMediaClient } from '../dist/index.mjs'

async function main() {
  console.log('🚀 Social Media Management Tool Demo')
  console.log('=====================================')
  
  const client = new SocialMediaClient()
  
  // 1. Generate AI-powered content
  console.log('\n1. Generating AI-powered content...')
  const twitterContent = await client.generateSocialContent({
    topic: 'artificial intelligence',
    platform: { id: 'twitter', name: 'Twitter', connected: true },
    tone: 'professional',
    length: 'short',
    includeHashtags: true,
    includeEmojis: true
  })
  console.log(`Twitter: ${twitterContent}`)

  const linkedinContent = await client.generateSocialContent({
    topic: 'machine learning',
    platform: { id: 'linkedin', name: 'LinkedIn', connected: true },
    tone: 'professional',
    length: 'medium',
    includeHashtags: true,
    includeEmojis: false
  })
  console.log(`LinkedIn: ${linkedinContent}`)

  // 2. Schedule posts
  console.log('\n2. Scheduling posts...')
  const post1 = await client.schedulePost({
    content: twitterContent,
    platform: { id: 'twitter', name: 'Twitter', connected: true },
    type: 'text',
    scheduledFor: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
    hashtags: ['#AI', '#Technology', '#Innovation'],
    mentions: ['@tech_news']
  })
  console.log(`Scheduled post: ${post1.id}`)

  const post2 = await client.schedulePost({
    content: linkedinContent,
    platform: { id: 'linkedin', name: 'LinkedIn', connected: true },
    type: 'text',
    scheduledFor: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // Day after tomorrow
    hashtags: ['#MachineLearning', '#AI', '#Business']
  })
  console.log(`Scheduled post: ${post2.id}`)

  // 3. Get content calendar
  console.log('\n3. Getting content calendar...')
  const startDate = new Date()
  const endDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  const calendar = await client.getContentCalendar(startDate, endDate, ['twitter', 'linkedin'])
  console.log(`Found ${calendar.posts.length} scheduled posts`)
  calendar.posts.forEach(post => {
    console.log(`- ${post.platform.name}: ${post.content.substring(0, 50)}...`)
  })

  // 4. Get analytics
  console.log('\n4. Getting analytics...')
  const analytics = await client.getSocialAnalytics('twitter', startDate, endDate)
  console.log(`Twitter Analytics:`)
  console.log(`- Impressions: ${analytics.metrics.impressions.toLocaleString()}`)
  console.log(`- Engagement Rate: ${analytics.engagementRate}`)
  console.log(`- Followers: ${analytics.metrics.followers.toLocaleString()}`)

  // 5. Monitor social mentions
  console.log('\n5. Monitoring social mentions...')
  const mentions = await client.monitorSocialMentions(
    ['twitter', 'linkedin'],
    ['AI', 'machine learning', 'technology'],
    true
  )
  console.log(`Found ${mentions.length} mentions`)
  mentions.slice(0, 3).forEach(mention => {
    console.log(`- ${mention.platform}: ${mention.content} (${mention.sentiment})`)
  })

  // 6. Upload media
  console.log('\n6. Uploading media...')
  const mediaResult = await client.uploadMediaContent({
    file: Buffer.from('mock image data'),
    filename: 'social-media-image.jpg',
    contentType: 'image/jpeg',
    platform: { id: 'instagram', name: 'Instagram', connected: true }
  })
  console.log(`Media uploaded: ${mediaResult.url}`)

  console.log('\n✅ Demo completed successfully!')
  console.log('Check out the examples/ directory for more detailed usage.')
}

main().catch(console.error)