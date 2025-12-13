import { SocialMediaClient, ContentCalendarManager } from '../dist/index.mjs'

async function main() {
  console.log('📅 Content Calendar Demo')
  console.log('========================')
  
  const client = new SocialMediaClient()
  const calendarManager = new ContentCalendarManager()

  // Create some sample posts
  const posts = [
    await client.schedulePost({
      content: 'Excited to share our latest AI breakthrough! This technology is changing everything.',
      platform: { id: 'twitter', name: 'Twitter', connected: true },
      type: 'text',
      scheduledFor: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
      hashtags: ['#AI', '#Technology', '#Innovation'],
      mentions: ['@tech_news']
    }),
    await client.schedulePost({
      content: 'Machine learning is transforming how we approach business challenges. Here are 5 key insights from our latest research.',
      platform: { id: 'linkedin', name: 'LinkedIn', connected: true },
      type: 'text',
      scheduledFor: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      hashtags: ['#MachineLearning', '#Business', '#Innovation']
    }),
    await client.schedulePost({
      content: 'Behind the scenes of our latest project! Swipe to see the transformation. ✨',
      platform: { id: 'instagram', name: 'Instagram', connected: true },
      type: 'image',
      scheduledFor: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      hashtags: ['#BehindTheScenes', '#Transformation', '#Creative']
    })
  ]

  posts.forEach(post => calendarManager.addPost(post))

  // 1. Get upcoming posts
  console.log('\n1. Upcoming posts for next 7 days:')
  const upcomingPosts = calendarManager.getUpcomingPosts(7)
  upcomingPosts.forEach(post => {
    console.log(`- ${post.platform.name} (${post.scheduledFor?.toLocaleString()}): ${post.content.substring(0, 60)}...`)
  })

  // 2. Get posts by platform
  console.log('\n2. Twitter posts:')
  const twitterPosts = calendarManager.getPostsByPlatform('twitter')
  twitterPosts.forEach(post => {
    console.log(`- ${post.content.substring(0, 60)}... (${post.status})`)
  })

  // 3. Get best posting times
  console.log('\n3. Best posting times:')
  const platforms = ['twitter', 'linkedin', 'instagram', 'facebook', 'tiktok']
  platforms.forEach(platform => {
    const times = calendarManager.getBestTimeToPost(platform)
    console.log(`- ${platform}: ${times.join(', ')}`)
  })

  // 4. Suggest post times
  console.log('\n4. Suggested post times for Twitter:')
  const suggestedTimes = calendarManager.suggestPostTimes('twitter', 3)
  suggestedTimes.forEach((time, index) => {
    console.log(`- Option ${index + 1}: ${time.toLocaleString()}`)
  })

  // 5. Generate content calendar
  console.log('\n5. Content calendar for next 30 days:')
  const startDate = new Date()
  const endDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
  const calendar = calendarManager.generateContentCalendar(startDate, endDate)
  
  console.log(`Date range: ${calendar.dateRange.start.toDateString()} - ${calendar.dateRange.end.toDateString()}`)
  console.log(`Platforms: ${calendar.platforms.join(', ')}`)
  console.log(`Total posts: ${calendar.posts.length}`)

  // 6. Find content gaps
  console.log('\n6. Content gaps for Twitter:')
  const contentGaps = calendarManager.getContentGaps('twitter', startDate, endDate)
  if (contentGaps.length > 0) {
    console.log(`Found ${contentGaps.length} days without posts:`)
    contentGaps.slice(0, 5).forEach(date => {
      console.log(`- ${date.toDateString()}`)
    })
  } else {
    console.log('No content gaps found!')
  }

  // 7. Export to CSV
  console.log('\n7. Exporting calendar to CSV...')
  const csvContent = calendarManager.exportToCSV(calendar)
  console.log('CSV content preview:')
  console.log(csvContent.split('\n').slice(0, 3).join('\n'))

  console.log('\n✅ Content calendar demo completed!')
}

main().catch(console.error)