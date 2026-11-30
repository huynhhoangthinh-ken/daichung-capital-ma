import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  Check,
  Clock,
  Globe2,
  Landmark,
  Newspaper,
  Phone,
  Scale,
  Search,
  Share2,
  ShieldAlert,
  Sparkles,
  Tag,
  TrendingUp,
} from 'lucide-react';
import { MA_NEWS_ARTICLES } from '../data/news';
import { Language, NewsArticle, NewsCategory, NewsRegion } from '../types/ma';

interface NewsSectionProps {
  lang: Language;
  selectedSlug: string | null;
  onSelectArticle: (slug: string | null) => void;
  onBackHome: () => void;
  onGoToContact: () => void;
}

const DEFAULT_TITLE = 'DaiChungCapital | Institutional M&A & Strategic Capital Platform';
const DEFAULT_DESC =
  'DaiChungCapital — Nền tảng Tư vấn, Cấu trúc Giao dịch & Triển khai Sản phẩm M&A Định chế hàng đầu khu vực Châu Á - Thái Bình Dương (VI / EN / 中文).';

export const NewsSection: React.FC<NewsSectionProps> = ({
  lang,
  selectedSlug,
  onSelectArticle,
  onBackHome,
  onGoToContact,
}) => {
  const [region, setRegion] = useState<NewsRegion>('all');
  const [category, setCategory] = useState<NewsCategory>('all');
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  const totalCount = MA_NEWS_ARTICLES.length;
  const vnCount = useMemo(
    () => MA_NEWS_ARTICLES.filter((a) => a.region === 'vietnam').length,
    []
  );
  const globalCount = useMemo(
    () => MA_NEWS_ARTICLES.filter((a) => a.region === 'international').length,
    []
  );

  const selectedArticle: NewsArticle | null = useMemo(() => {
    if (!selectedSlug) return null;
    return MA_NEWS_ARTICLES.find((a) => a.slug === selectedSlug) ?? null;
  }, [selectedSlug]);

  // Dynamic SEO <title>, <meta name="description"> & JSON-LD NewsArticle Schema
  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    let ldScript = document.getElementById('dcc-news-jsonld') as HTMLScriptElement | null;

    if (selectedArticle) {
      document.title = `${selectedArticle.title[lang]} | DaiChungCapital M&A`;
      if (metaDesc) {
        metaDesc.setAttribute('content', selectedArticle.seoDescription[lang]);
      }

      const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'NewsArticle',
        headline: selectedArticle.title[lang],
        description: selectedArticle.seoDescription[lang],
        datePublished: selectedArticle.publishedDate,
        dateModified: selectedArticle.publishedDate,
        author: {
          '@type': 'Organization',
          name: 'DaiChungCapital M&A Research Desk',
        },
        publisher: {
          '@type': 'Organization',
          name: 'DaiChungCapital',
          url: 'https://daichungproperties.com',
        },
        keywords: selectedArticle.seoKeywords.join(', '),
        mainEntityOfPage: `https://daichungproperties.com/#news/${selectedArticle.slug}`,
      };

      if (!ldScript) {
        ldScript = document.createElement('script');
        ldScript.id = 'dcc-news-jsonld';
        ldScript.type = 'application/ld+json';
        document.head.appendChild(ldScript);
      }
      ldScript.textContent = JSON.stringify(jsonLd);
    } else {
      document.title =
        lang === 'vi'
          ? 'Tin tức & Phân tích Chuyên sâu M&A 2026 | DaiChungCapital'
          : lang === 'zh'
            ? '2026年并购资讯与机构深度研报 | DaiChungCapital'
            : '2026 M&A News & Institutional Intelligence | DaiChungCapital';
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          lang === 'vi'
            ? `Cập nhật ${totalCount} thương vụ M&A Việt Nam và Quốc tế nổi bật nhất năm 2026 theo nguồn chính thống kèm đánh giá chuyên sâu định chế từ DaiChungCapital.`
            : DEFAULT_DESC
        );
      }
      if (ldScript) ldScript.remove();
    }

    return () => {
      document.title = DEFAULT_TITLE;
      if (metaDesc) metaDesc.setAttribute('content', DEFAULT_DESC);
      const existing = document.getElementById('dcc-news-jsonld');
      if (existing) existing.remove();
    };
  }, [selectedArticle, lang]);

  const labels = useMemo(() => {
    if (lang === 'en') {
      return {
        eyebrow: 'M&A INTELLIGENCE DESK · 2026 EDITION',
        title: 'Vietnam & Global M&A Deal Intelligence 2026',
        subtitle:
          `${totalCount} officially reported 2026 M&A transactions across Vietnam and global capital markets—paired with institutional-grade valuation, structuring, and synergy analysis from DaiChungCapital.`,
        backHome: 'Back to Home',
        backList: `Back to All ${totalCount} M&A Briefings`,
        searchPlaceholder: 'Search deals, acquirers, targets, sectors (e.g. SpaceX, VinFast, BIDV, Sanofi)...',
        regions: {
          all: `All Markets (${totalCount})`,
          vietnam: `Vietnam (${vnCount})`,
          international: `Global (${globalCount})`,
        },
        categories: {
          all: 'All Sectors',
          real_estate: 'Real Estate & Industrial',
          banking_finance: 'Banking & Fintech',
          tech_ai: 'Tech & AI',
          energy_infra: 'Energy & Infrastructure',
          healthcare: 'Healthcare & Pharma',
          consumer_industrial: 'Consumer & Materials',
        },
        regionBadge: { vietnam: 'VIETNAM M&A', international: 'GLOBAL M&A' },
        readMin: 'min read',
        readMore: 'Read Institutional Analysis',
        sourceLabel: 'Official Source',
        acquirerLabel: 'Acquirer / Investor',
        targetLabel: 'Target Asset',
        valueLabel: 'Deal Value / Scale',
        statusLabel: 'Deal Status',
        expertTitle: 'DaiChungCapital Institutional M&A Deep-Dive Commentary',
        expertSub: 'Valuation · Structuring · Synergy & Execution Risk Assessment',
        thesis: '1. Strategic Rationale & Market Signal',
        valuation: '2. Valuation & Deal Structuring',
        synergy: '3. Synergies & Execution Risks',
        takeaway: '4. DaiChungCapital Advisory Takeaway',
        keywords: 'SEO Topics & Tags',
        related: 'Related 2026 M&A Briefings',
        copyLink: 'Copy Article Link',
        copied: 'Link Copied',
        ctaTitle: 'Exploring a Strategic Acquisition, Divestment, or JV in Vietnam?',
        ctaDesc:
          'Connect confidentially with DaiChungCapital’s senior M&A directors for valuation benchmarking, blind-teaser structuring, and cross-border investor outreach.',
        ctaBtn: 'Request Confidential Mandate Call',
        empty: 'No matching 2026 M&A articles found. Try clearing your filters.',
        reset: 'Reset Filters',
      };
    }
    if (lang === 'zh') {
      return {
        eyebrow: '并购情报与投行研报 · 2026年度专刊',
        title: '2026年越南及全球重磅并购（M&A）动态与深度点评',
        subtitle:
          `精选2026年${totalCount}宗越南及国际权威媒体披露的标志性并购案例，由DaiChungCapital投行团队提供机构级估值、交易架构与协同风控点评。`,
        backHome: '返回首页',
        backList: `返回全部${totalCount}篇并购研报`,
        searchPlaceholder: '搜索交易方、标的、行业关键词（如 SpaceX, VinFast, BIDV, Sanofi）...',
        regions: {
          all: `全部市场 (${totalCount})`,
          vietnam: `越南市场 (${vnCount})`,
          international: `国际市场 (${globalCount})`,
        },
        categories: {
          all: '全部行业',
          real_estate: '地产与工业物流',
          banking_finance: '银行与金融科技',
          tech_ai: '科技与人工智能',
          energy_infra: '能源与基础设施',
          healthcare: '医疗与生物医药',
          consumer_industrial: '消费与核心材料',
        },
        regionBadge: { vietnam: '越南并购', international: '国际并购' },
        readMin: '分钟阅读',
        readMore: '阅读机构深度分析',
        sourceLabel: '权威信源',
        acquirerLabel: '买方 / 投资方',
        targetLabel: '目标资产',
        valueLabel: '交易规模',
        statusLabel: '交易状态',
        expertTitle: 'DaiChungCapital 机构级M&A深度点评',
        expertSub: '估值体系 · 交易结构 · 协同效应与交割风控',
        thesis: '1. 战略逻辑与市场信号',
        valuation: '2. 估值水平与交易结构',
        synergy: '3. 协同效应与核心风险',
        takeaway: '4. DaiChungCapital 投行实战建议',
        keywords: 'SEO 核心标签',
        related: '相关2026年并购研报',
        copyLink: '复制文章链接',
        copied: '已复制链接',
        ctaTitle: '正在筹划越南跨境收购、资产剥离或战略合资？',
        ctaDesc: '立即保密对接DaiChungCapital高级并购董事团队，获取估值对标、盲测摘要与跨境买方撮合服务。',
        ctaBtn: '预约保密投行咨询',
        empty: '未找到匹配的2026年并购文章，请尝试重置筛选条件。',
        reset: '重置筛选',
      };
    }
    return {
      eyebrow: 'M&A INTELLIGENCE DESK · CẬP NHẬT CHÍNH THỐNG 2026',
      title: 'Tin tức & Đánh giá Chuyên sâu Thương vụ M&A 2026',
      subtitle:
        `Tổng hợp ${totalCount} thương vụ M&A Việt Nam và Quốc tế nổi bật nhất năm 2026 từ nguồn báo chí – định chế chính thống (Reuters, Bloomberg, VIR, Grant Thornton, Freshfields, CafeF, VnEconomy) kèm góc nhìn phân tích định giá & cấu trúc giao dịch cao cấp từ DaiChungCapital.`,
      backHome: 'Quay lại Trang chủ',
      backList: `Quay lại danh sách ${totalCount} bài M&A 2026`,
      searchPlaceholder: 'Tìm kiếm thương vụ, bên mua, mục tiêu, ngành (VD: VinFast, BIDV, SpaceX, Sanofi)...',
      regions: {
        all: `Tất cả (${totalCount})`,
        vietnam: `Việt Nam (${vnCount})`,
        international: `Quốc tế (${globalCount})`,
      },
      categories: {
        all: 'Tất cả lĩnh vực',
        real_estate: 'Bất động sản & KCN',
        banking_finance: 'Ngân hàng & Fintech',
        tech_ai: 'Công nghệ & AI',
        energy_infra: 'Năng lượng & Hạ tầng',
        healthcare: 'Y tế & Dược phẩm',
        consumer_industrial: 'Tiêu dùng & Vật liệu',
      },
      regionBadge: { vietnam: 'M&A VIỆT NAM', international: 'M&A QUỐC TẾ' },
      readMin: 'phút đọc',
      readMore: 'Đọc phân tích chuyên sâu',
      sourceLabel: 'Nguồn chính thống',
      acquirerLabel: 'Bên mua / Nhà đầu tư',
      targetLabel: 'Tài sản / Doanh nghiệp mục tiêu',
      valueLabel: 'Quy mô giao dịch',
      statusLabel: 'Trạng thái thương vụ',
      expertTitle: 'Đánh giá Chuyên sâu Cao cấp M&A — DaiChungCapital Research',
      expertSub: 'Luận điểm Chiến lược · Định giá & Cấu trúc · Cộng hưởng & Quản trị Rủi ro',
      thesis: '1. Luận điểm Chiến lược & Tín hiệu Thị trường',
      valuation: '2. Định giá & Cấu trúc Giao dịch (Valuation & Structuring)',
      synergy: '3. Giá trị Cộng hưởng & Ma trận Rủi ro Thực thi',
      takeaway: '4. Khuyến nghị Hành động từ DaiChungCapital',
      keywords: 'Từ khóa SEO & Chủ đề',
      related: 'Bài phân tích M&A 2026 liên quan',
      copyLink: 'Sao chép link bài viết',
      copied: 'Đã sao chép link',
      ctaTitle: 'Đang tìm kiếm cơ hội M&A, gọi vốn chiến lược hoặc thoái vốn tại Việt Nam?',
      ctaDesc:
        'Kết nối bảo mật trực tiếp với Ban Giám đốc Khối M&A DaiChungCapital để được thẩm định sơ bộ, định giá độc lập và cấu trúc giao dịch chuẩn quốc tế.',
      ctaBtn: 'Kết nối Tư vấn Độc quyền',
      empty: 'Không tìm thấy bài viết M&A phù hợp với bộ lọc hiện tại.',
      reset: 'Đặt lại bộ lọc',
    };
  }, [lang]);

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MA_NEWS_ARTICLES.filter((a) => {
      if (region !== 'all' && a.region !== region) return false;
      if (category !== 'all' && a.category !== category) return false;
      if (!q) return true;
      const haystack = [
        a.title[lang],
        a.excerpt[lang],
        a.acquirer,
        a.target,
        a.dealValue,
        a.officialSource,
        ...a.seoKeywords,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [region, category, query, lang]);

  const relatedArticles = useMemo(() => {
    if (!selectedArticle) return [];
    return MA_NEWS_ARTICLES.filter(
      (a) => a.id !== selectedArticle.id && (a.region === selectedArticle.region || a.category === selectedArticle.category)
    ).slice(0, 3);
  }, [selectedArticle]);

  const handleCopyShareLink = () => {
    if (!selectedArticle) return;
    const shareUrl = `${window.location.origin}/#news/${selectedArticle.slug}`;
    navigator.clipboard?.writeText(shareUrl).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // ================= FULL SEO ARTICLE READER VIEW =================
  if (selectedArticle) {
    return (
      <article className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Top Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b dcc-divider">
            <button
              type="button"
              onClick={() => onSelectArticle(null)}
              className="cursor-pointer inline-flex items-center gap-2 text-xs sm:text-sm font-semibold dcc-text-gold hover:opacity-80 transition-opacity"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{labels.backList}</span>
            </button>

            <button
              type="button"
              onClick={handleCopyShareLink}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg dcc-surface px-3 py-1.5 text-xs font-medium dcc-text-secondary hover:opacity-85 transition-opacity"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Share2 className="h-3.5 w-3.5 dcc-text-gold" />}
              <span>{copied ? labels.copied : labels.copyLink}</span>
            </button>
          </div>

          {/* Article Header */}
          <header className="pt-8 space-y-5">
            <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-mono-finance">
              <span
                className={`rounded-full px-3 py-1 font-semibold ${
                  selectedArticle.region === 'vietnam' ? 'dcc-badge-emerald' : 'dcc-badge-gold'
                }`}
              >
                {labels.regionBadge[selectedArticle.region]}
              </span>
              <span className="rounded-full dcc-surface px-3 py-1 dcc-text-secondary">
                {labels.categories[selectedArticle.category]}
              </span>
              <span className="inline-flex items-center gap-1 dcc-text-muted">
                <Calendar className="h-3.5 w-3.5 dcc-text-gold" />
                {selectedArticle.publishedDate}
              </span>
              <span className="inline-flex items-center gap-1 dcc-text-muted">
                <Clock className="h-3.5 w-3.5 dcc-text-gold" />
                {selectedArticle.readTimeMin} {labels.readMin}
              </span>
            </div>

            <h1 className="font-serif-luxury text-3xl sm:text-4xl lg:text-[42px] font-semibold dcc-text-primary leading-[1.18]">
              {selectedArticle.title[lang]}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed dcc-text-secondary">
              {selectedArticle.excerpt[lang]}
            </p>
          </header>

          {/* Executive Deal Snapshot Card */}
          <section className="mt-8 rounded-2xl dcc-surface-gold p-5 sm:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-1">
                <p className="text-[10px] font-mono-finance uppercase tracking-wider dcc-text-muted flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 dcc-text-gold" />
                  {labels.acquirerLabel}
                </p>
                <p className="text-sm font-semibold dcc-text-primary">{selectedArticle.acquirer}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-mono-finance uppercase tracking-wider dcc-text-muted flex items-center gap-1.5">
                  <Briefcase className="h-3.5 w-3.5 dcc-text-gold" />
                  {labels.targetLabel}
                </p>
                <p className="text-sm font-semibold dcc-text-primary">{selectedArticle.target}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-mono-finance uppercase tracking-wider dcc-text-muted flex items-center gap-1.5">
                  <TrendingUp className="h-3.5 w-3.5 dcc-text-gold" />
                  {labels.valueLabel}
                </p>
                <p className="text-sm font-mono-finance font-bold dcc-text-gold">{selectedArticle.dealValue}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-mono-finance uppercase tracking-wider dcc-text-muted flex items-center gap-1.5">
                  <Landmark className="h-3.5 w-3.5 dcc-text-gold" />
                  {labels.statusLabel}
                </p>
                <p className="text-sm font-semibold dcc-text-primary">{selectedArticle.dealStatus[lang]}</p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t dcc-divider flex flex-wrap items-center justify-between gap-2 text-xs dcc-text-muted">
              <span>
                <strong className="dcc-text-secondary">{labels.sourceLabel}:</strong> {selectedArticle.officialSource}
              </span>
              <span className="font-mono-finance text-[11px] dcc-text-gold">DaiChungCapital Verified 2026 Record</span>
            </div>
          </section>

          {/* Main SEO Editorial Sections */}
          <div className="mt-10 space-y-8">
            {selectedArticle.sections.map((sec, idx) => (
              <section key={idx} className="space-y-3">
                <h2 className="font-serif-luxury text-2xl sm:text-3xl font-semibold dcc-text-primary">
                  {sec.heading[lang]}
                </h2>
                <p className="text-[15px] sm:text-base leading-[1.85] dcc-text-secondary">
                  {sec.body[lang]}
                </p>
              </section>
            ))}
          </div>

          {/* Institutional M&A Deep-Dive Commentary Box */}
          <section className="mt-12 rounded-2xl glass-panel border p-6 sm:p-8 space-y-6" style={{ borderColor: 'var(--gold-border-strong)' }}>
            <div className="flex items-start gap-3 pb-4 border-b dcc-divider">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-gradient shadow-md">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-serif-luxury text-2xl sm:text-3xl font-semibold dcc-text-primary">
                  {labels.expertTitle}
                </h2>
                <p className="text-xs font-mono-finance uppercase tracking-wider dcc-text-gold mt-1">
                  {labels.expertSub}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-xl dcc-surface p-5 space-y-2">
                <h3 className="text-xs font-mono-finance uppercase tracking-wider dcc-text-gold font-semibold flex items-center gap-1.5">
                  <TrendingUp className="h-4 w-4" />
                  {labels.thesis}
                </h3>
                <p className="text-sm leading-relaxed dcc-text-secondary">
                  {selectedArticle.expertAnalysis.thesis[lang]}
                </p>
              </div>

              <div className="rounded-xl dcc-surface p-5 space-y-2">
                <h3 className="text-xs font-mono-finance uppercase tracking-wider dcc-text-gold font-semibold flex items-center gap-1.5">
                  <Scale className="h-4 w-4" />
                  {labels.valuation}
                </h3>
                <p className="text-sm leading-relaxed dcc-text-secondary">
                  {selectedArticle.expertAnalysis.valuationAndStructure[lang]}
                </p>
              </div>

              <div className="rounded-xl dcc-surface p-5 space-y-2">
                <h3 className="text-xs font-mono-finance uppercase tracking-wider dcc-text-gold font-semibold flex items-center gap-1.5">
                  <ShieldAlert className="h-4 w-4" />
                  {labels.synergy}
                </h3>
                <p className="text-sm leading-relaxed dcc-text-secondary">
                  {selectedArticle.expertAnalysis.synergyAndRisks[lang]}
                </p>
              </div>

              <div className="rounded-xl dcc-surface-gold p-5 space-y-2">
                <h3 className="text-xs font-mono-finance uppercase tracking-wider dcc-text-gold font-semibold flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4" />
                  {labels.takeaway}
                </h3>
                <p className="text-sm leading-relaxed dcc-text-primary font-medium">
                  {selectedArticle.expertAnalysis.dccTakeaway[lang]}
                </p>
              </div>
            </div>
          </section>

          {/* SEO Keywords */}
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-mono-finance dcc-text-muted mr-1">
              <Tag className="h-3.5 w-3.5 dcc-text-gold" />
              {labels.keywords}:
            </span>
            {selectedArticle.seoKeywords.map((kw) => (
              <span
                key={kw}
                className="rounded-full dcc-surface px-3 py-1 text-xs dcc-text-secondary"
              >
                #{kw}
              </span>
            ))}
          </div>

          {/* Institutional Mandate CTA Banner */}
          <div className="mt-10 rounded-2xl dcc-surface-gold p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h3 className="font-serif-luxury text-2xl font-semibold dcc-text-primary">
                {labels.ctaTitle}
              </h3>
              <p className="text-sm leading-relaxed dcc-text-muted">{labels.ctaDesc}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href="tel:0906060036"
                className="inline-flex items-center justify-center gap-2 rounded-xl dcc-surface px-4 py-3 text-xs font-mono-finance font-semibold dcc-text-primary hover:opacity-85 transition-opacity"
              >
                <Phone className="h-4 w-4 dcc-text-gold" />
                0906060036
              </a>
              <button
                type="button"
                onClick={onGoToContact}
                className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl bg-gold-gradient px-5 py-3 text-xs font-semibold shadow-lg hover:opacity-95 transition-opacity"
              >
                <span>{labels.ctaBtn}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <section className="mt-14 pt-10 border-t dcc-divider">
              <h3 className="font-serif-luxury text-2xl font-semibold dcc-text-primary mb-6">
                {labels.related}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {relatedArticles.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectArticle(item.slug)}
                    className="cursor-pointer text-left rounded-xl dcc-surface p-5 flex flex-col justify-between gap-4 hover:-translate-y-0.5 transition-all"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 text-[10px] font-mono-finance">
                        <span className={item.region === 'vietnam' ? 'dcc-badge-emerald rounded-full px-2 py-0.5' : 'dcc-badge-gold rounded-full px-2 py-0.5'}>
                          {labels.regionBadge[item.region]}
                        </span>
                        <span className="dcc-text-gold font-semibold">{item.dealValue}</span>
                      </div>
                      <h4 className="font-serif-luxury text-lg font-semibold dcc-text-primary leading-snug line-clamp-3">
                        {item.title[lang]}
                      </h4>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold dcc-text-gold">
                      {labels.readMore}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    );
  }

  // ================= MAIN NEWSROOM LISTING VIEW (20 ARTICLES) =================
  return (
    <section id="news" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Back Button & Eyebrow */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <button
            type="button"
            onClick={onBackHome}
            className="cursor-pointer inline-flex items-center gap-2 text-xs font-semibold dcc-text-gold hover:opacity-80 transition-opacity"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{labels.backHome}</span>
          </button>

          <span className="inline-flex items-center gap-1.5 rounded-full dcc-badge-gold px-3 py-1 text-[11px] font-mono-finance font-semibold">
            <Newspaper className="h-3.5 w-3.5" />
            <span>{totalCount} VERIFIED 2026 M&A BRIEFINGS</span>
          </span>
        </div>

        {/* Hero Heading */}
        <div className="max-w-4xl space-y-4">
          <p className="text-xs font-mono-finance uppercase tracking-[0.22em] dcc-text-gold font-semibold">
            {labels.eyebrow}
          </p>
          <h1 className="font-serif-luxury text-3xl sm:text-5xl font-semibold dcc-text-primary leading-tight">
            {labels.title}
          </h1>
          <p className="text-sm sm:text-base leading-relaxed dcc-text-muted">
            {labels.subtitle}
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="mt-8 rounded-2xl dcc-surface p-4 sm:p-5 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Market Tabs */}
            <div className="inline-flex flex-wrap items-center gap-2">
              {(['all', 'vietnam', 'international'] as NewsRegion[]).map((r) => {
                const active = region === r;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRegion(r)}
                    className={`cursor-pointer inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                      active
                        ? 'bg-gold-gradient shadow-md'
                        : 'dcc-surface dcc-text-secondary hover:opacity-90'
                    }`}
                  >
                    <Globe2 className="h-3.5 w-3.5" />
                    <span>{labels.regions[r]}</span>
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-96">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 dcc-text-gold" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={labels.searchPlaceholder}
                className="w-full rounded-xl border dcc-divider pl-10 pr-4 py-2.5 text-xs sm:text-sm dcc-text-primary focus:outline-none"
                style={{ backgroundColor: 'var(--bg-inset)' }}
              />
            </div>
          </div>

          {/* Sector Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t dcc-divider">
            {(
              [
                'all',
                'real_estate',
                'banking_finance',
                'tech_ai',
                'energy_infra',
                'healthcare',
                'consumer_industrial',
              ] as NewsCategory[]
            ).map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-medium transition-all ${
                    active
                      ? 'dcc-badge-gold font-semibold'
                      : 'dcc-text-muted hover:dcc-text-primary border dcc-divider'
                  }`}
                >
                  {labels.categories[cat]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Articles Grid */}
        {filteredArticles.length === 0 ? (
          <div className="mt-10 rounded-2xl dcc-surface p-12 text-center space-y-4">
            <p className="text-sm dcc-text-muted">{labels.empty}</p>
            <button
              type="button"
              onClick={() => {
                setRegion('all');
                setCategory('all');
                setQuery('');
              }}
              className="cursor-pointer rounded-lg dcc-badge-gold px-4 py-2 text-xs font-semibold"
            >
              {labels.reset}
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article, idx) => (
              <article
                key={article.id}
                onClick={() => onSelectArticle(article.slug)}
                className={`cursor-pointer group rounded-2xl p-6 flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-1 ${
                  article.featured && idx < 2 && region === 'all' && category === 'all' && !query
                    ? 'dcc-surface-gold'
                    : 'dcc-surface'
                }`}
              >
                <div className="space-y-3.5">
                  {/* Top Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono-finance">
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-semibold ${
                        article.region === 'vietnam' ? 'dcc-badge-emerald' : 'dcc-badge-gold'
                      }`}
                    >
                      {labels.regionBadge[article.region]}
                    </span>
                    <span className="font-bold dcc-text-gold text-xs">{article.dealValue}</span>
                  </div>

                  {/* Sector & Date */}
                  <div className="flex items-center gap-3 text-[11px] dcc-text-muted">
                    <span>{labels.categories[article.category]}</span>
                    <span className="opacity-40">•</span>
                    <span className="font-mono-finance">{article.publishedDate}</span>
                  </div>

                  {/* Title */}
                  <h2 className="font-serif-luxury text-xl sm:text-[22px] font-semibold dcc-text-primary leading-snug group-hover:opacity-85 transition-opacity">
                    {article.title[lang]}
                  </h2>

                  {/* Deal Parties */}
                  <p className="text-[11px] font-mono-finance dcc-text-gold">
                    {article.acquirer} → {article.target}
                  </p>

                  {/* Excerpt */}
                  <p className="text-xs sm:text-[13px] leading-relaxed dcc-text-muted line-clamp-3">
                    {article.excerpt[lang]}
                  </p>
                </div>

                {/* Footer Row */}
                <div className="pt-4 border-t dcc-divider flex items-center justify-between gap-2">
                  <span className="text-[11px] dcc-text-muted truncate max-w-[58%]">
                    {article.officialSource}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold dcc-text-gold shrink-0 group-hover:translate-x-0.5 transition-transform">
                    <span>{labels.readMore}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
