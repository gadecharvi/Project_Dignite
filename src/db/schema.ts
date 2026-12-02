import {
  boolean,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  name: text('name').notNull().default(''),
  role: text('role').notNull().default('viewer'), // 'admin' | 'viewer'
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const globalMessages = pgTable('global_messages', {
  id: serial('id').primaryKey(),
  authorName: text('author_name').notNull().default('Anonymous'),
  isAnonymous: boolean('is_anonymous').notNull().default(false),
  country: text('country').notNull(),
  countryCode: text('country_code').notNull(),
  countryFlag: text('country_flag').notNull(),
  message: text('message').notNull(),
  category: text('category').notNull(),
  status: text('status').notNull().default('pending'), // 'pending' | 'approved' | 'rejected'
  isFeatured: boolean('is_featured').notNull().default(false),
  appreciationCount: integer('appreciation_count').notNull().default(0),
  cardStyle: text('card_style').notNull().default('soft-blue'), // 'soft-blue' | 'white' | 'gingham'
  createdAt: timestamp('created_at').defaultNow().notNull(),
  approvedAt: timestamp('approved_at'),
});

export const teamMembers = pgTable('team_members', {
  id: serial('id').primaryKey(),
  fullName: text('full_name').notNull(),
  designation: text('designation').notNull().default(''),
  tier: text('tier').notNull().default('member'), // 'leadership' | 'core' | 'member'
  intro: text('intro').notNull().default(''),
  responsibilities: text('responsibilities').notNull().default(''),
  instagramHandle: text('instagram_handle').notNull().default(''),
  photoUrl: text('photo_url').notNull().default(''),
  displayOrder: integer('display_order').notNull().default(0),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const initiatives = pgTable('initiatives', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  title: text('title').notNull(),
  category: text('category').notNull(),
  description: text('description').notNull(),
  objective: text('objective').notNull(),
  targetCommunity: text('target_community').notNull(),
  status: text('status').notNull().default('Upcoming / Planning'),
  dateLabel: text('date_label').notNull().default('Planned'),
  outcomes: text('outcomes').notNull().default(''),
  imageUrl: text('image_url').notNull().default(''),
  isFeatured: boolean('is_featured').notNull().default(false),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const galleryItems = pgTable('gallery_items', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  caption: text('caption').notNull(),
  category: text('category').notNull(),
  mediaType: text('media_type').notNull().default('image'), // 'image' | 'video'
  mediaUrl: text('media_url').notNull(),
  eventName: text('event_name').notNull().default(''),
  eventDate: text('event_date').notNull().default(''),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const blogPosts = pgTable('blog_posts', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  title: text('title').notNull(),
  excerpt: text('excerpt').notNull(),
  content: text('content').notNull(),
  author: text('author').notNull(),
  category: text('category').notNull(),
  readingTime: text('reading_time').notNull().default('4 min read'),
  coverImageUrl: text('cover_image_url').notNull().default(''),
  publishedDate: text('published_date').notNull(),
  isFeatured: boolean('is_featured').notNull().default(false),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const siteStats = pgTable('site_stats', {
  id: serial('id').primaryKey(),
  statKey: text('stat_key').notNull().unique(),
  label: text('label').notNull(),
  value: integer('value'),
  suffix: text('suffix').notNull().default(''),
  isPlaceholder: boolean('is_placeholder').notNull().default(true),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const contactSubmissions = pgTable('contact_submissions', {
  id: serial('id').primaryKey(),
  enquiryType: text('enquiry_type').notNull(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  organization: text('organization').notNull().default(''),
  message: text('message').notNull(),
  status: text('status').notNull().default('new'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const adminSettings = pgTable('admin_settings', {
  id: serial('id').primaryKey(),
  settingKey: text('setting_key').notNull().unique(),
  settingValue: text('setting_value').notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
