import { SocialMediaClient, AnalyticsManager } from '../dist/index.mjs'

async function main() {
  console.log('📊 Social Media Analytics Demo')
  console.log('=============================')
  
  const client = new SocialMediaClient()
  const analyticsManager = new AnalyticsManager()

  // 1. Generate analytics for different platforms
  console.log('\n1. Generating analytics for Twitter...')
  const startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
  const endDate = new Date()
  
  const twitterAnalytics = await client.getSocialAnalytics('twitter', startDate, endDate)
  console.log('Twitter Analytics:')
  console.log(`- Impressions: ${twitterAnalytics.metrics.impressions.toLocaleString()}`)
  console.log(`- Reach: ${twitterAnalytics.metrics.reach.toLocaleString()}`)
  console.log(`- Engagement Rate: ${twitterAnalytics.engagementRate}`)
  console.log(`- Followers: ${twitterAnalytics.metrics.followers.toLocaleString()}`)
  console.log(`- Growth: ${twitterAnalytics.growth.followers > 0 ? '+' : ''}${twitterAnalytics.growth.followers} followers`)

  // 2. Generate analytics for LinkedIn
  console.log('\n2. Generating analytics for LinkedIn...')
  const linkedinAnalytics = await client.getSocialAnalytics('linkedin', startDate, endDate)
  console.log('LinkedIn Analytics:')
  console.log(`- Impressions: ${linkedinAnalytics.metrics.impressions.toLocaleString()}`)
  console.log(`- Engagement Rate: ${linkedinAnalytics.engagementRate}`)
  console.log(`- Connections: ${linkedinAnalytics.metrics.followers.toLocaleString()}`)

  // 3. Calculate engagement rates
  console.log('\n3. Calculating engagement rates...')
  if (twitterAnalytics.topPosts[0]?.analytics) {
    const engagementRate = analyticsManager.calculateEngagementRate(twitterAnalytics.topPosts[0].analytics)
    console.log(`Top Twitter post engagement rate: ${engagementRate}`)
  }

  // 4. Get audience insights
  console.log('\n4. Twitter audience insights:')
  const insights = analyticsManager.getAudienceInsights(twitterAnalytics)
  console.log(`- Audience Quality: ${insights.audienceQuality}`)
  console.log(`- Total Reach: ${insights.totalReach.toLocaleString()}`)
  console.log(`- Best Content Type: ${insights.contentPerformance.bestContentType}`)
  console.log(`- Optimal Posting Times: ${insights.optimalPostingTimes.join(', ')}`)

  // 5. Generate comprehensive report
  console.log('\n5. Generating comprehensive analytics report...')
  const report = analyticsManager.generateReport(twitterAnalytics)
  console.log(report)

  // 6. Export analytics to CSV
  console.log('\n6. Exporting analytics to CSV...')
  const csvData = analyticsManager.exportAnalyticsToCSV(twitterAnalytics)
  console.log('CSV data preview:')
  console.log(csvData)

  // 7. Compare platform performance
  console.log('\n7. Platform performance comparison:')
  const platforms = ['twitter', 'linkedin', 'facebook', 'instagram', 'tiktok']
  const platformAnalytics = []

  for (const platform of platforms) {
    try {
      const analytics = await client.getSocialAnalytics(platform, startDate, endDate)
      platformAnalytics.push({
        platform,
        engagementRate: parseFloat(analytics.engagementRate.replace('%', '')),
        impressions: analytics.metrics.impressions,
        followers: analytics.metrics.followers
      })
    } catch (error) {
      console.log(`Could not generate analytics for ${platform}`)
    }
  }

  platformAnalytics.sort((a, b) => b.engagementRate - a.engagementRate)
  console.log('Platforms ranked by engagement rate:')
  platformAnalytics.forEach((data, index) => {
    console.log(`${index + 1}. ${data.platform}: ${data.engagementRate}% engagement rate`)
  })

  console.log('\n✅ Analytics demo completed!')
  console.log('Check out the full report and CSV exports above.')
}

main().catch(console.error)