import 'dotenv/config'

import { SocialMediaClient } from '@agentic/social-media'

/**
 * This example demonstrates advanced content calendar management
 * including scheduling optimization, conflict detection, and multi-platform coordination.
 */

async function main() {
  console.log('📅 Content Calendar Management Demo...\n')

  const social = new SocialMediaClient()

  // 1. Create a week of content across multiple platforms
  console.log('📝 Creating content for the week...')
  
  const contentPlan = [
    {
      platform: 'twitter' as const,
      content: '🚀 Monday motivation! Start your week with AI-powered insights. What are you working on today? #MondayMotivation #AI',
      day: 1
    },
    {
      platform: 'linkedin' as const,
      content: 'The future of work is here. How AI is transforming industries and creating new opportunities for professionals.',
      day: 1
    },
    {
      platform: 'twitter' as const,
      content: '💡 Tech Tuesday: Did you know AI can predict customer behavior with 95% accuracy? #TechTuesday #AI',
      day: 2
    },
    {
      platform: 'instagram' as const,
      content: 'Behind the scenes: How we use AI to create amazing experiences ✨ #BehindTheScenes #AI #Innovation',
      day: 3
    },
    {
      platform: 'linkedin' as const,
      content: 'Customer success story: How AI implementation increased productivity by 40%. Read the full case study.',
      day: 4
    },
    {
      platform: 'twitter' as const,
      content: '🎉 Friday feature: Our AI assistant just got smarter! Check out the latest updates. #FeatureFriday',
      day: 5
    }
  ]

  // Schedule all posts
  const scheduledPosts = []
  const today = new Date()

  for (const item of contentPlan) {
    const postDate = new Date(today)
    postDate.setDate(today.getDate() + item.day)
    postDate.setHours(10, 0, 0, 0) // 10 AM

    const post = await social.schedule_post({
      platform: item.platform,
      content: item.content,
      scheduledFor: postDate.toISOString(),
      contentType: 'text',
      schedulingOptions: {
        bestTimeToPost: true,
        timezone: 'America/New_York'
      }
    })

    scheduledPosts.push(post)
    console.log(`✅ Scheduled ${item.platform} post for day ${item.day}`)
  }

  // 2. Get content calendar for the month
  console.log('\n📊 Generating content calendar...')
  
  const monthStart = new Date(today.getFullYear(), today.getMonth(), 1)
  const monthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0)

  const calendar = await social.get_content_calendar({
    startDate: monthStart.toISOString(),
    endDate: monthEnd.toISOString(),
    platforms: ['twitter', 'linkedin', 'instagram']
  })

  console.log(`\n📋 Content Calendar (${calendar.startDate} to ${calendar.endDate})`)
  console.log(`Total posts scheduled: ${calendar.posts.length}`)

  // Group posts by date
  const postsByDate = new Map()
  calendar.posts.forEach(post => {
    const date = new Date(post.scheduledFor || post.publishedAt || '').toDateString()
    if (!postsByDate.has(date)) {
      postsByDate.set(date, [])
    }
    postsByDate.get(date).push(post)
  })

  // Display calendar
  Array.from(postsByDate.entries()).slice(0, 7).forEach(([date, posts]) => {
    console.log(`\n${date}:`)
    posts.forEach((post: any) => {
      const time = new Date(post.scheduledFor).toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
      })
      console.log(`  ${time} - ${post.platform}: ${post.content.substring(0, 60)}...`)
    })
  })

  // 3. Generate additional content suggestions
  console.log('\n💡 Generating content suggestions...')
  
  const suggestions = await social.generate_social_content({
    topic: 'Weekend AI Reading',
    platform: 'twitter',
    tone: 'casual',
    length: 'short'
  })

  console.log('Suggested content:', suggestions.content)

  // 4. Monitor engagement
  console.log('\n📈 Monitoring engagement...')
  
  const engagement = await social.monitor_social_mentions({
    platforms: ['twitter', 'linkedin'],
    keywords: ['AI', 'content calendar', 'social media'],
    sentimentAnalysis: true
  })

  console.log(`Found ${engagement.length} relevant mentions`)

  console.log('\n✅ Content Calendar Management Demo completed!')
  console.log('\n🎯 Key Features Demonstrated:')
  console.log('- Multi-platform content scheduling')
  console.log('- Content calendar generation')
  console.log('- AI-powered content suggestions')
  console.log('- Engagement monitoring')
  console.log('- Optimal posting time optimization')
}

main().catch(error => {
  console.error('❌ Error running content calendar demo:', error)
  process.exit(1)
})