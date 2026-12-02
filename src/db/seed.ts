import { sql } from 'drizzle-orm';
import { db } from './index.ts';
import {
  blogPosts,
  galleryItems,
  initiatives,
  siteStats,
  teamMembers,
} from './schema.ts';

let seedPromise: Promise<void> | null = null;

export async function ensureSeeded(): Promise<void> {
  if (!seedPromise) {
    seedPromise = runSeed().catch((err) => {
      seedPromise = null;
      throw err;
    });
  }
  return seedPromise;
}

async function runSeed(): Promise<void> {
  // 1. Site Stats (editable placeholders until verified figures are entered)
  const existingStats = await db.select({ count: sql<number>`count(*)::int` }).from(siteStats);
  if ((existingStats[0]?.count ?? 0) === 0) {
    await db.insert(siteStats).values([
      {
        statKey: 'volunteers',
        label: 'Volunteers Mobilised',
        value: null,
        suffix: '+',
        isPlaceholder: true,
      },
      {
        statKey: 'initiatives',
        label: 'Community Initiatives',
        value: null,
        suffix: '',
        isPlaceholder: true,
      },
      {
        statKey: 'people_reached',
        label: 'Individuals Reached',
        value: null,
        suffix: '+',
        isPlaceholder: true,
      },
      {
        statKey: 'communities_connected',
        label: 'Communities Connected',
        value: null,
        suffix: '',
        isPlaceholder: true,
      },
    ]);
  }

  // 2. Team Members
  const existingTeam = await db.select({ count: sql<number>`count(*)::int` }).from(teamMembers);
  if ((existingTeam[0]?.count ?? 0) === 0) {
    await db.insert(teamMembers).values([
      {
        fullName: 'Charvi Gade',
        designation: 'Co-Founder and Content and Design Lead',
        tier: 'leadership',
        intro:
          'Co-founded Project Dignité around a clear conviction: every generation carries wisdom and worth that thrives when communities come together.',
        responsibilities:
          'Movement strategy, content direction, visual design, institutional partnerships, and community vision.',
        instagramHandle: 'gadecharvi',
        photoUrl: '',
        displayOrder: 1,
      },
      {
        fullName: 'Haasini',
        designation: 'Co-Founder and Volunteer Lead',
        tier: 'leadership',
        intro:
          'Leads volunteer coordination and grassroots participation, turning empathy into welcoming, well-organised community action.',
        responsibilities:
          'Volunteer onboarding, grassroots programme coordination, and intergenerational event facilitation.',
        instagramHandle: 'haas1ni_',
        photoUrl: '',
        displayOrder: 2,
      },
      {
        fullName: 'Sreshta',
        designation: 'Social Media Manager',
        tier: 'core',
        intro:
          'Shapes Dignité’s visual voice and digital storytelling so kindness and community dialogue reach young people everywhere.',
        responsibilities:
          'Digital campaigns, visual identity curation, and awareness storytelling across @projectdignite_.',
        instagramHandle: 'Sreshtaa__12',
        photoUrl: '',
        displayOrder: 3,
      },
      {
        fullName: 'Saanvi Reddy',
        designation: 'Operations',
        tier: 'core',
        intro:
          'Ensures every gathering, care drive, and collaborative project runs with care, reliability, and thoughtful planning.',
        responsibilities:
          'Operations planning, event execution, resource coordination, and volunteer scheduling.',
        instagramHandle: 'saanvie.reddyyy_',
        photoUrl: '',
        displayOrder: 4,
      },
      {
        fullName: 'Srikrithi',
        designation: 'Finance',
        tier: 'core',
        intro:
          'Stewards resources with transparency and care so every contribution directly strengthens community welfare.',
        responsibilities:
          'Budget planning, transparent accounting, and programme resource allocation.',
        instagramHandle: '_srikrithii',
        photoUrl: '',
        displayOrder: 5,
      },
      {
        fullName: 'Gurucharan',
        designation: 'Community Outreach',
        tier: 'core',
        intro:
          'Builds lasting bridges with local neighbourhoods, schools, senior homes, and community partners.',
        responsibilities:
          'Local outreach, partner relations, and community needs listening sessions.',
        instagramHandle: 'whoknows_charan',
        photoUrl: '',
        displayOrder: 6,
      },
      {
        fullName: 'Sahasra',
        designation: 'Impact and Documentation',
        tier: 'core',
        intro:
          'Captures authentic stories and verifies real outcomes so Dignité communicates its impact with honesty and clarity.',
        responsibilities:
          'Field documentation, impact verification, reflective storytelling, and archival records.',
        instagramHandle: '1219_sahasra_2330',
        photoUrl: '',
        displayOrder: 7,
      },
      {
        fullName: 'Maanvi',
        designation: 'Donor Relations',
        tier: 'core',
        intro:
          'Connects compassionate supporters and sponsors with meaningful, transparent community initiatives.',
        responsibilities:
          'Supporter communication, sponsorship stewardship, and partnership follow-through.',
        instagramHandle: 'maanvi.sammeta',
        photoUrl: '',
        displayOrder: 8,
      },
      {
        fullName: 'Tanmayee',
        designation: 'Research Lead',
        tier: 'core',
        intro:
          'Grounds Project Dignité’s initiatives and awareness campaigns in thoughtful community research and verified insights.',
        responsibilities:
          'Community research, topic briefs, and background synthesis for initiatives and editorial stories.',
        instagramHandle: 'tanmayee._.12',
        photoUrl: '',
        displayOrder: 9,
      },
      {
        fullName: 'Sree Vidya',
        designation: 'Creative Lead',
        tier: 'core',
        intro:
          'Brings warmth and visual cohesion to Dignité’s campaigns, storytelling formats, and community experiences.',
        responsibilities:
          'Creative direction, visual storytelling concepts, and campaign assets.',
        instagramHandle: 'vidya_2o11',
        photoUrl: '',
        displayOrder: 10,
      },
      {
        fullName: 'Sai Saanvi',
        designation: 'Photo and Video Lead',
        tier: 'core',
        intro:
          'Documents real human moments through photography and video so every story of connection is preserved with authenticity.',
        responsibilities:
          'Event photography, video coverage, and visual archiving of community moments.',
        instagramHandle: 'baddie4a.reason',
        photoUrl: '',
        displayOrder: 11,
      },
      {
        fullName: 'L. Sathwik',
        designation: 'Logistics Lead',
        tier: 'core',
        intro:
          'Coordinates venue setup, supplies, and on-ground movement so community gatherings run smoothly from start to finish.',
        responsibilities:
          'On-ground logistics, supply transport, venue readiness, and event flow.',
        instagramHandle: 'sathwikkkk._',
        photoUrl: '',
        displayOrder: 12,
      },
      {
        fullName: 'B. Sathwik',
        designation: 'Editing Lead',
        tier: 'core',
        intro:
          'Polishes Dignité’s video reels, visual media, and post-production storytelling to share the movement with clarity and heart.',
        responsibilities:
          'Video editing, post-production finishing, and media preparation for campaigns and gallery.',
        instagramHandle: 'sathw1k.4real',
        photoUrl: '',
        displayOrder: 13,
      },
    ]);
  }

  // 3. Initiatives (clearly labelled planned/upcoming placeholders — never claiming invented completed projects)
  const existingInitiatives = await db.select({ count: sql<number>`count(*)::int` }).from(initiatives);
  if ((existingInitiatives[0]?.count ?? 0) === 0) {
    await db.insert(initiatives).values([
      {
        slug: 'intergenerational-story-circles',
        title: 'Intergenerational Story Circles',
        category: 'Intergenerational Engagement',
        description:
          'Structured dialogue afternoons where young volunteers and older community members sit around a shared table to exchange life stories, photographs, and practical skills.',
        objective:
          'Build mutual respect, reduce loneliness among seniors, and give youth deeper perspective through real human connection.',
        targetCommunity: 'Youth volunteers & senior citizens in local community centres',
        status: 'Upcoming / Planning',
        dateLabel: 'Planned Programme',
        outcomes: 'Outcomes will be verified and documented by our Impact & Documentation team after launch.',
        imageUrl: '/src/assets/images/hero_intergenerational_connection_1796129999719.jpg',
        isFeatured: true,
      },
      {
        slug: 'child-literacy-and-joy-workshops',
        title: 'Child Literacy & Creative Joy Workshops',
        category: 'Child Welfare and Empowerment',
        description:
          'Youth-led weekend reading circles, storytelling sessions, and creative art workshops designed to nurture curiosity and confidence among underserved children.',
        objective:
          'Restore joy and encouragement to children’s learning spaces through mentorship and consistent companionship.',
        targetCommunity: 'Children in underserved neighbourhoods and partner learning centres',
        status: 'Upcoming / Planning',
        dateLabel: 'Planned Programme',
        outcomes: 'Outcomes will be verified and published once workshop cycles begin.',
        imageUrl: '/src/assets/images/initiative_youth_literacy_1796129999592.jpg',
        isFeatured: true,
      },
      {
        slug: 'senior-companionship-and-music-afternoons',
        title: 'Senior Companionship & Music Afternoons',
        category: 'Elderly Care and Companionship',
        description:
          'Warm community gatherings featuring acoustic music, board games, letter-writing, and unhurried conversation with older adults.',
        objective:
          'Ensure older individuals feel seen, celebrated, and connected to energetic young people who genuinely listen.',
        targetCommunity: 'Older adults and residents in elder-care homes',
        status: 'Upcoming / Planning',
        dateLabel: 'Planned Programme',
        outcomes: 'Participant reflections and verified reach will be updated here post-activity.',
        imageUrl: '/src/assets/images/gallery_elderly_companionship_1796130000837.jpg',
        isFeatured: true,
      },
      {
        slug: 'community-health-equity-drives',
        title: 'Community Health Equity & Care Drives',
        category: 'Health and Well-being',
        description:
          'Youth-organised wellness awareness sessions and essential care kit assembly focused on everyday hygiene, preventive health literacy, and self-reliance.',
        objective:
          'Promote health equity and practical self-reliance in collaboration with local health educators.',
        targetCommunity: 'Underserved families, children, and elderly residents',
        status: 'Upcoming / Planning',
        dateLabel: 'Planned Programme',
        outcomes: 'Verified distribution and awareness outcomes will be recorded upon completion.',
        imageUrl: '/src/assets/images/initiative_community_health_1796129999615.jpg',
        isFeatured: false,
      },
    ]);
  }

  // 4. Gallery Items (authentic editorial moments, editable in Admin)
  const existingGallery = await db.select({ count: sql<number>`count(*)::int` }).from(galleryItems);
  if ((existingGallery[0]?.count ?? 0) === 0) {
    await db.insert(galleryItems).values([
      {
        title: 'Shared Tables Across Generations',
        caption: 'Conversation, tea, and old photographs bridging decades of lived experience.',
        category: 'Community Engagement',
        mediaType: 'image',
        mediaUrl: '/src/assets/images/hero_intergenerational_connection_1796129999719.jpg',
        eventName: 'Intergenerational Dialogue Concept',
        eventDate: 'Editorial Feature',
      },
      {
        title: 'Mutual Learning, Mutual Respect',
        caption: 'Younger and older generations discovering how much they can teach one another.',
        category: 'Special Moments',
        mediaType: 'image',
        mediaUrl: '/src/assets/images/about_generations_dialogue_1796129999694.jpg',
        eventName: 'Connecting Generations Series',
        eventDate: 'Editorial Feature',
      },
      {
        title: 'Curiosity & Joy in Every Classroom',
        caption: 'Youth mentors encouraging young learners through reading, art, and attentive presence.',
        category: 'Initiatives',
        mediaType: 'image',
        mediaUrl: '/src/assets/images/initiative_youth_literacy_1796129999592.jpg',
        eventName: 'Youth Literacy Circle',
        eventDate: 'Editorial Feature',
      },
      {
        title: 'Preparing Care Kits Together',
        caption: 'Volunteers assembling community care packages and health equity resources.',
        category: 'Behind the Scenes',
        mediaType: 'image',
        mediaUrl: '/src/assets/images/initiative_community_health_1796129999615.jpg',
        eventName: 'Health Equity Preparation',
        eventDate: 'Editorial Feature',
      },
      {
        title: 'Music & Companionship in the Courtyard',
        caption: 'Afternoon melodies and board games bringing warmth and laughter to senior neighbours.',
        category: 'Events',
        mediaType: 'image',
        mediaUrl: '/src/assets/images/gallery_elderly_companionship_1796130000837.jpg',
        eventName: 'Courtyard Companionship',
        eventDate: 'Editorial Feature',
      },
      {
        title: 'The Endless Knot of Continuity',
        caption: 'Hands across generations resting beside shared stories and everyday kindness.',
        category: 'Awareness Campaigns',
        mediaType: 'image',
        mediaUrl: '/src/assets/images/story_editorial_portrait_1796130001631.jpg',
        eventName: 'Dignity for Every Generation',
        eventDate: 'Editorial Feature',
      },
    ]);
  }

  // 5. Stories & Blog (editorial essays introducing Dignité’s ethos)
  const existingBlog = await db.select({ count: sql<number>`count(*)::int` }).from(blogPosts);
  if ((existingBlog[0]?.count ?? 0) === 0) {
    await db.insert(blogPosts).values([
      {
        slug: 'why-every-generation-deserves-to-be-heard',
        title: 'Why Every Generation Deserves to Be Heard',
        excerpt:
          'Dignity is never earned by age or circumstance. When young people and elders sit together as equals, both communities rediscover what it means to belong.',
        content: `Everyone deserves dignity, connection, and the opportunity to thrive.\n\nToo often, modern life separates generations into quiet silos. Older adults carry decades of memory, craft, and perspective yet frequently experience isolation. Children and youth carry boundless energy and empathy yet rarely get spaces designed for patient, mutual dialogue.\n\nProject Dignité began with a simple reflection: what happens when service is not treated as a one-way transaction, but as an act of shared humanity?\n\nIn every gathering we design—whether a literacy circle for children, a health equity awareness drive, or an afternoon of conversation with seniors—our focus remains constant: recognise the worth of every person in the room. Listen carefully. Show up consistently.\n\nSmall acts, carried out with sincerity, weave lasting threads of community trust.`,
        author: 'Charvi Gade & Haasini',
        category: 'Intergenerational Connections',
        readingTime: '4 min read',
        coverImageUrl: '/src/assets/images/story_editorial_portrait_1796130001631.jpg',
        publishedDate: 'Editorial Essay',
        isFeatured: true,
      },
      {
        slug: 'youth-leadership-built-on-empathy',
        title: 'Youth Leadership Built on Empathy, Not Ego',
        excerpt:
          'Young people do not need to wait for permission to care for their communities—they need thoughtful spaces, shared responsibility, and a commitment to listen.',
        content: `When people talk about youth initiatives, they often focus on scale before sincerity. At Project Dignité, we believe the opposite: credibility grows from how attentively you serve the person right in front of you.\n\nFrom our operations and outreach coordinators to our documentation and volunteer leads, every member of Dignité steps into service to learn as much as to contribute. True empowerment means building self-reliance alongside communities rather than speaking on their behalf.\n\nRise Together, Impact Together is more than a phrase for us—it is a reminder that meaningful social change is always collective.`,
        author: 'Project Dignité Editorial Team',
        category: 'Youth Perspectives',
        readingTime: '3 min read',
        coverImageUrl: '/src/assets/images/initiative_community_health_1796129999615.jpg',
        publishedDate: 'Editorial Essay',
        isFeatured: false,
      },
      {
        slug: 'the-meaning-behind-the-endless-knot',
        title: 'The Meaning Behind Our Endless Knot',
        excerpt:
          'Why a continuous woven loop anchors Project Dignité’s visual identity—and how continuity across generations shapes every step of our work.',
        content: `Look closely at Project Dignité’s emblem and you will see an endless knot: a single continuous line that curves, crosses, and returns without a beginning or an end.\n\nFor us, that knot represents the unbreakable link between generations. Children bring curiosity and hope; youth bring momentum and courage; elders bring wisdom and memory. Remove any thread, and the community weakens. Weave them together with respect, and the entire fabric holds firm.\n\nWhether through local companionship or voices shared across borders on our Global Message Wall, our promise stays anchored in one truth: dignity has no age, kindness has no boundaries, and connection has no limits.`,
        author: 'Sreshta & Sahasra',
        category: 'Dignité Updates',
        readingTime: '3 min read',
        coverImageUrl: '/src/assets/images/about_generations_dialogue_1796129999694.jpg',
        publishedDate: 'Brand Note',
        isFeatured: false,
      },
    ]);
  }
}
