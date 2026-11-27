import { NewsArticle } from '../types/ma';
import { VIETNAM_NEWS_2026 } from './newsVietnam';
import { GLOBAL_NEWS_2026 } from './newsGlobal';

export const MA_NEWS_ARTICLES: NewsArticle[] = [
  ...VIETNAM_NEWS_2026,
  ...GLOBAL_NEWS_2026,
].sort((a, b) => b.publishedDate.localeCompare(a.publishedDate));
