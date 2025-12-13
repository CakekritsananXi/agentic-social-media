# @agentic/social-media

Social media management tools for scheduling, posting, and analytics across multiple platforms.

## Features

- 🗓️ **Content Calendar**: Schedule and manage posts across platforms
- 📱 **Multi-Platform Support**: Twitter/X, LinkedIn, Instagram, Facebook
- 🤖 **AI-Powered Content**: Generate and optimize social media content
- 📊 **Analytics Dashboard**: Track engagement and performance metrics
- 💬 **Social Listening**: Monitor comments and mentions
- ⚡ **Real-time Posting**: Instant or scheduled content publishing

## Installation

```bash
npm install @agentic/social-media
```

## Usage

```typescript
import { SocialMediaClient } from '@agentic/social-media'

const social = new SocialMediaClient()

// Schedule a post
const post = await social.schedulePost({
  platform: 'twitter',
  content: 'Exciting news about AI development! 🚀',
  scheduledFor: '2024-01-15T10:00:00Z',
  tags: ['AI', 'Technology', 'Innovation']
})

// Get content calendar
const calendar = await social.getContentCalendar({
  startDate: '2024-01-01',
  endDate: '2024-01-31',
  platforms: ['twitter', 'linkedin']
})

// Analyze engagement
const analytics = await social.getAnalytics({
  platform: 'twitter',
  dateRange: 'last30days'
})
```

## Environment Variables

```bash
# Twitter/X API
TWITTER_API_KEY=your_twitter_api_key
TWITTER_API_SECRET=your_twitter_api_secret
TWITTER_ACCESS_TOKEN=your_twitter_access_token
TWITTER_ACCESS_SECRET=your_twitter_access_secret

# LinkedIn API
LINKEDIN_CLIENT_ID=your_linkedin_client_id
LINKEDIN_CLIENT_SECRET=your_linkedin_client_secret

# Facebook/Instagram
FACEBOOK_APP_ID=your_facebook_app_id
FACEBOOK_APP_SECRET=your_facebook_app_secret
FACEBOOK_ACCESS_TOKEN=your_facebook_access_token
```

## License

AGPL-3.0