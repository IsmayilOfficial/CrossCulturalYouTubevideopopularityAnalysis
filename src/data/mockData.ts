export interface VideoItem {
  id: string;
  title: string;
  channelTitle: string;
  category: string;
  views: number;
  likes: number;
  dislikes: number;
  commentCount: number;
  trendingDate: string;
  publishTime: string;
  daysToTrending: number;
  country: 'IN' | 'RU' | 'UK';
  thumbnailUrl: string;
  sentiment: 'Positive' | 'Neutral' | 'Negative';
}

export interface RegionSummary {
  country: 'IN' | 'RU' | 'UK';
  name: string;
  totalVideos: number;
  avgViews: number;
  avgLikes: number;
  avgDislikes: number;
  avgComments: number;
  viewsLikesCorr: number;
  viewsDislikesCorr: number;
  viewsCommentsCorr: number;
}

export const REGION_SUMMARIES: Record<'IN' | 'RU' | 'UK', RegionSummary> = {
  IN: {
    country: 'IN',
    name: 'India',
    totalVideos: 37352,
    avgViews: 1450200,
    avgLikes: 68400,
    avgDislikes: 3120,
    avgComments: 7450,
    viewsLikesCorr: 0.81,
    viewsDislikesCorr: 0.44,
    viewsCommentsCorr: 0.62,
  },
  RU: {
    country: 'RU',
    name: 'Russia',
    totalVideos: 40720,
    avgViews: 980400,
    avgLikes: 42100,
    avgDislikes: 2450,
    avgComments: 5120,
    viewsLikesCorr: 0.76,
    viewsDislikesCorr: 0.39,
    viewsCommentsCorr: 0.58,
  },
  UK: {
    country: 'UK',
    name: 'United Kingdom',
    totalVideos: 38910,
    avgViews: 1120500,
    avgLikes: 53800,
    avgDislikes: 2180,
    avgComments: 4890,
    viewsLikesCorr: 0.79,
    viewsDislikesCorr: 0.41,
    viewsCommentsCorr: 0.59,
  }
};

export const CATEGORY_DISTRIBUTION = [
  { category: 'Entertainment', IN: 32, RU: 28, UK: 30 },
  { category: 'Music', IN: 28, RU: 31, UK: 29 },
  { category: 'Gaming', IN: 12, RU: 15, UK: 14 },
  { category: 'Comedy', IN: 10, RU: 8, UK: 11 },
  { category: 'People & Blogs', IN: 8, RU: 9, UK: 7 },
  { category: 'News & Politics', IN: 6, RU: 5, UK: 5 },
  { category: 'Science & Tech', IN: 4, RU: 4, UK: 4 },
];

export const TITLE_LENGTH_ANALYSIS = [
  { lengthRange: '0-20 chars', avgViews: 650000, engagementRate: 3.2 },
  { lengthRange: '21-40 chars', avgViews: 1250000, engagementRate: 5.4 },
  { lengthRange: '41-60 chars', avgViews: 1580000, engagementRate: 6.1 },
  { lengthRange: '61-80 chars', avgViews: 1120000, engagementRate: 4.8 },
  { lengthRange: '81+ chars', avgViews: 780000, engagementRate: 3.5 },
];

export const MOCK_VIDEOS: VideoItem[] = [
  // India
  {
    id: 'IN_1',
    title: 'Dil Bechara Official Trailer | Sushant Singh Rajput | Sanjana Sanghi | A.R. Rahman',
    channelTitle: 'Fox Star Hindi',
    category: 'Film & Animation',
    views: 45200000,
    likes: 5200000,
    dislikes: 24000,
    commentCount: 310000,
    trendingDate: '2020-07-06',
    publishTime: '2020-07-05',
    daysToTrending: 1,
    country: 'IN',
    thumbnailUrl: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&w=400&q=80',
    sentiment: 'Positive',
  },
  {
    id: 'IN_2',
    title: 'BADSHAH - GURNAZ CHATTHA | TOP TENTH HIT 2020',
    channelTitle: 'Sony Music India',
    category: 'Music',
    views: 28500000,
    likes: 1850000,
    dislikes: 95000,
    commentCount: 84000,
    trendingDate: '2020-05-12',
    publishTime: '2020-05-10',
    daysToTrending: 2,
    country: 'IN',
    thumbnailUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=400&q=80',
    sentiment: 'Positive',
  },
  {
    id: 'IN_3',
    title: 'PUBG Mobile India Series 2020 Grand Finals - Day 3',
    channelTitle: 'PUBG Mobile India Official',
    category: 'Gaming',
    views: 14200000,
    likes: 920000,
    dislikes: 18000,
    commentCount: 65000,
    trendingDate: '2020-06-20',
    publishTime: '2020-06-19',
    daysToTrending: 1,
    country: 'IN',
    thumbnailUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=400&q=80',
    sentiment: 'Neutral',
  },
  {
    id: 'IN_4',
    title: 'CarryMinati - YOUTUBE VS TIKTOK: THE END',
    channelTitle: 'CarryMinati',
    category: 'Comedy',
    views: 75100000,
    likes: 11200000,
    dislikes: 310000,
    commentCount: 1800000,
    trendingDate: '2020-05-18',
    publishTime: '2020-05-17',
    daysToTrending: 1,
    country: 'IN',
    thumbnailUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=400&q=80',
    sentiment: 'Negative',
  },
  {
    id: 'IN_5',
    title: 'India vs China Border Situation Explained in 10 Minutes',
    channelTitle: 'Dhruv Rathee',
    category: 'News & Politics',
    views: 9800000,
    likes: 890000,
    dislikes: 42000,
    commentCount: 95000,
    trendingDate: '2020-06-15',
    publishTime: '2020-06-14',
    daysToTrending: 1,
    country: 'IN',
    thumbnailUrl: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=400&q=80',
    sentiment: 'Neutral',
  },

  // Russia
  {
    id: 'RU_1',
    title: 'Little Big - Uno - Russia - Official Music Video - Eurovision 2020',
    channelTitle: 'Little Big',
    category: 'Music',
    views: 185000000,
    likes: 4200000,
    dislikes: 120000,
    commentCount: 450000,
    trendingDate: '2020-03-14',
    publishTime: '2020-03-12',
    daysToTrending: 2,
    country: 'RU',
    thumbnailUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80',
    sentiment: 'Positive',
  },
  {
    id: 'RU_2',
    title: 'MORGENSHTERN - Cadillac (feat. Elman)',
    channelTitle: 'MORGENSHTERN',
    category: 'Music',
    views: 92000000,
    likes: 3100000,
    dislikes: 290000,
    commentCount: 210000,
    trendingDate: '2020-06-10',
    publishTime: '2020-06-08',
    daysToTrending: 2,
    country: 'RU',
    thumbnailUrl: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?auto=format&fit=crop&w=400&q=80',
    sentiment: 'Positive',
  },
  {
    id: 'RU_3',
    title: 'вДудь - ЧБД? (Что было дальше?) / wDud',
    channelTitle: 'вДудь',
    category: 'Entertainment',
    views: 31000000,
    likes: 1900000,
    dislikes: 45000,
    commentCount: 140000,
    trendingDate: '2020-04-20',
    publishTime: '2020-04-18',
    daysToTrending: 2,
    country: 'RU',
    thumbnailUrl: 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=400&q=80',
    sentiment: 'Positive',
  },
  {
    id: 'RU_4',
    title: 'Immortality in Minecraft - How we built a massive cyber city',
    channelTitle: 'EeOneGuy',
    category: 'Gaming',
    views: 12500000,
    likes: 980000,
    dislikes: 21000,
    commentCount: 52000,
    trendingDate: '2020-05-05',
    publishTime: '2020-05-03',
    daysToTrending: 2,
    country: 'RU',
    thumbnailUrl: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&w=400&q=80',
    sentiment: 'Positive',
  },
  {
    id: 'RU_5',
    title: 'COVID-19 Quarantine in Moscow - Official Police Checkpoint Review',
    channelTitle: 'Navalny LIVE',
    category: 'News & Politics',
    views: 8900000,
    likes: 640000,
    dislikes: 53000,
    commentCount: 88000,
    trendingDate: '2020-04-02',
    publishTime: '2020-04-01',
    daysToTrending: 1,
    country: 'RU',
    thumbnailUrl: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=400&q=80',
    sentiment: 'Negative',
  },

  // United Kingdom
  {
    id: 'UK_1',
    title: 'Eminem - Godzilla ft. Juice WRLD (Official Music Video)',
    channelTitle: 'EminemMusic',
    category: 'Music',
    views: 310000000,
    likes: 11500000,
    dislikes: 180000,
    commentCount: 680000,
    trendingDate: '2020-03-10',
    publishTime: '2020-03-09',
    daysToTrending: 1,
    country: 'UK',
    thumbnailUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=400&q=80',
    sentiment: 'Positive',
  },
  {
    id: 'UK_2',
    title: 'Sidemen Tinder in Real Life 3',
    channelTitle: 'Sidemen',
    category: 'Entertainment',
    views: 22000000,
    likes: 1800000,
    dislikes: 21000,
    commentCount: 95000,
    trendingDate: '2020-06-14',
    publishTime: '2020-06-13',
    daysToTrending: 1,
    country: 'UK',
    thumbnailUrl: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=400&q=80',
    sentiment: 'Positive',
  },
  {
    id: 'UK_3',
    title: 'Gordon Ramsay Destroys Another Kitchen Nightmare',
    channelTitle: 'Gordon Ramsay',
    category: 'Entertainment',
    views: 15400000,
    likes: 920000,
    dislikes: 12000,
    commentCount: 42000,
    trendingDate: '2020-05-22',
    publishTime: '2020-05-20',
    daysToTrending: 2,
    country: 'UK',
    thumbnailUrl: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=400&q=80',
    sentiment: 'Positive',
  },
  {
    id: 'UK_4',
    title: 'BUILDING THE ULTIMATE £10,000 GAMING PC SETUP',
    channelTitle: 'LMG Clips / UK Tech',
    category: 'Science & Tech',
    views: 8700000,
    likes: 610000,
    dislikes: 8500,
    commentCount: 29000,
    trendingDate: '2020-04-15',
    publishTime: '2020-04-14',
    daysToTrending: 1,
    country: 'UK',
    thumbnailUrl: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=400&q=80',
    sentiment: 'Positive',
  },
  {
    id: 'UK_5',
    title: 'Prime Minister Boris Johnson Coronavirus Address to the Nation',
    channelTitle: 'UK Government / BBC News',
    category: 'News & Politics',
    views: 19200000,
    likes: 310000,
    dislikes: 95000,
    commentCount: 145000,
    trendingDate: '2020-03-24',
    publishTime: '2020-03-23',
    daysToTrending: 1,
    country: 'UK',
    thumbnailUrl: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80',
    sentiment: 'Negative',
  }
];

export const CORRELATION_MATRIX = [
  { metric: 'Views', views: 1.00, likes: 0.79, dislikes: 0.42, comments: 0.58, categoryId: 0.12 },
  { metric: 'Likes', views: 0.79, likes: 1.00, dislikes: 0.31, comments: 0.68, categoryId: 0.08 },
  { metric: 'Dislikes', views: 0.42, likes: 0.31, dislikes: 1.00, comments: 0.72, categoryId: 0.15 },
  { metric: 'Comments', views: 0.58, likes: 0.68, dislikes: 0.72, comments: 1.00, categoryId: 0.09 },
  { metric: 'Category ID', views: 0.12, likes: 0.08, dislikes: 0.15, comments: 0.09, categoryId: 1.00 },
];
