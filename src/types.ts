export interface SiteStat {
  id: number;
  statKey: string;
  label: string;
  value: number | null;
  suffix: string;
  isPlaceholder: boolean;
  updatedAt?: string;
}

export interface TeamMember {
  id: number;
  fullName: string;
  designation: string;
  tier: 'leadership' | 'core' | 'member' | string;
  intro: string;
  responsibilities: string;
  instagramHandle: string;
  photoUrl: string;
  displayOrder: number;
}

export interface Initiative {
  id: number;
  slug: string;
  title: string;
  category: string;
  description: string;
  objective: string;
  targetCommunity: string;
  status: string;
  dateLabel: string;
  outcomes: string;
  imageUrl: string;
  isFeatured: boolean;
}

export interface GalleryItem {
  id: number;
  title: string;
  caption: string;
  category: string;
  mediaType: 'image' | 'video' | string;
  mediaUrl: string;
  eventName: string;
  eventDate: string;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  category: string;
  readingTime: string;
  coverImageUrl: string;
  publishedDate: string;
  isFeatured: boolean;
}

export interface GlobalMessage {
  id: number;
  authorName: string;
  isAnonymous: boolean;
  country: string;
  countryCode: string;
  countryFlag: string;
  message: string;
  category: string;
  status: 'pending' | 'approved' | 'rejected' | string;
  isFeatured: boolean;
  appreciationCount: number;
  cardStyle: 'soft-blue' | 'white' | 'gingham' | string;
  createdAt: string;
  approvedAt: string | null;
}

export interface ParticipatingCountry {
  country: string;
  countryCode: string;
  countryFlag: string;
  count: number;
}

export interface ContactSubmission {
  id: number;
  enquiryType: string;
  name: string;
  email: string;
  organization: string;
  message: string;
  status: string;
  createdAt: string;
}
