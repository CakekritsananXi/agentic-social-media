import { z } from 'zod'

// Platform types
export const PlatformSchema = z.enum(['twitter', 'linkedin', 'instagram', 'facebook', 'tiktok'])
export type Platform = z.infer<typeof PlatformSchema>

// Post status
export const PostStatusSchema = z.enum(['draft', 'scheduled', 'published', 'failed'])
export type PostStatus = z.infer<typeof PostStatusSchema>

// Content types
export const ContentTypeSchema = z.enum(['text', 'image', 'video', 'carousel', 'story'])
export type ContentType = z.infer<typeof ContentTypeSchema>

// Base post interface
export const BasePostSchema = z.object({
  id: z.string().optional(),
  platform: PlatformSchema,
  content: z.string(),
  contentType: ContentTypeSchema.default('text'),
  tags: z.array(z.string()).default([]),
  mentions: z.array(z.string()).default([]),
  hashtags: z.array(z.string()).default([]),
  scheduledFor: z.string().datetime().optional(),
  publishedAt: z.string().datetime().optional(),
  status: PostStatusSchema.default('draft'),
  metadata: z.record(z.unknown()).optional()
})

// Image post
export const ImagePostSchema = BasePostSchema.extend({
  contentType: z.literal('image'),
  mediaUrls: z.array(z.string().url()),
  altText: z.string().optional()
})

// Video post
export const VideoPostSchema = BasePostSchema.extend({
  contentType: z.literal('video'),
  mediaUrls: z.array(z.string().url()),
  thumbnailUrl: z.string().url().optional(),
  duration: z.number().int().positive().optional()
})

// Carousel post
export const CarouselPostSchema = BasePostSchema.extend({
  contentType: z.literal('carousel'),
  mediaUrls: z.array(z.string().url()),
  captions: z.array(z.string()).optional()
})

// Story post
export const StoryPostSchema = BasePostSchema.extend({
  contentType: z.literal('story'),
  mediaUrls: z.array(z.string().url()),
  duration: z.number().int().positive().max(15).default(7),
  links: z.array(z.object({
    url: z.string().url(),
    text: z.string().optional()
  })).optional()
})

// Union of all post types
export const PostSchema = z.union([
  BasePostSchema,
  ImagePostSchema,
  VideoPostSchema,
  CarouselPostSchema,
  StoryPostSchema
])
export type Post = z.infer<typeof PostSchema>

// Analytics
export const AnalyticsSchema = z.object({
  platform: PlatformSchema,
  dateRange: z.object({
    start: z.string().datetime(),
    end: z.string().datetime()
  }),
  metrics: z.object({
    impressions: z.number().int().nonnegative(),
    reach: z.number().int().nonnegative(),
    engagement: z.number().int().nonnegative(),
    likes: z.number().int().nonnegative(),
    shares: z.number().int().nonnegative(),
    comments: z.number().int().nonnegative(),
    clicks: z.number().int().nonnegative(),
    ctr: z.number().nonnegative(),
    engagementRate: z.number().nonnegative()
  })
})
export type Analytics = z.infer<typeof AnalyticsSchema>

// Content calendar
export const ContentCalendarSchema = z.object({
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  platforms: z.array(PlatformSchema).optional(),
  posts: z.array(PostSchema)
})
export type ContentCalendar = z.infer<typeof ContentCalendarSchema>

// Social listening
export const SocialCommentSchema = z.object({
  id: z.string(),
  postId: z.string(),
  platform: PlatformSchema,
  author: z.string(),
  content: z.string(),
  createdAt: z.string().datetime(),
  likes: z.number().int().nonnegative().default(0),
  replies: z.array(z.string()).default([]),
  sentiment: z.enum(['positive', 'negative', 'neutral']).optional()
})
export type SocialComment = z.infer<typeof SocialCommentSchema>

// AI-generated content
export const AIGeneratedContentSchema = z.object({
  content: z.string(),
  hashtags: z.array(z.string()).default([]),
  mentions: z.array(z.string()).default([]),
  tone: z.enum(['professional', 'casual', 'humorous', 'inspirational']).default('professional'),
  length: z.enum(['short', 'medium', 'long']).default('medium'),
  platform: PlatformSchema.optional()
})
export type AIGeneratedContent = z.infer<typeof AIGeneratedContentSchema>

// Scheduling options
export const SchedulingOptionsSchema = z.object({
  bestTimeToPost: z.boolean().default(true),
  timezone: z.string().default('UTC'),
  frequency: z.enum(['once', 'daily', 'weekly', 'monthly']).default('once'),
  repeatPattern: z.object({
    days: z.array(z.enum(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'])).optional(),
    times: z.array(z.string()).optional()
  }).optional()
})
export type SchedulingOptions = z.infer<typeof SchedulingOptionsSchema>