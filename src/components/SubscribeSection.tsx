import React, { useState } from 'react';
import {
  BellRing,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Language } from '../types/ma';

interface SubscribeSectionProps {
  lang: Language;
  compact?: boolean;
}

type Channel = 'email' | 'zalo';
type TopicKey = 'all' | 'vietnam' | 'global' | 'pipeline';

interface StoredSubscription {
  refCode: string;
  channel: Channel;
  contact: string;
  name: string;
  topic: TopicKey;
  createdAt: string;
}

const STORAGE_SUB_KEY = 'dcc_newsletter_subscriptions_v1';
const ZALO_OFFICIAL_URL = 'https://zalo.me/0906060036';
const CONTACT_EMAIL = 'ceo@daichungproperties.com';
const SHARE_URL = 'https://daichungproperties.com/#subscribe';

export const SubscribeSection: React.FC<SubscribeSectionProps> = ({ lang, compact = false }) => {
  const [channel, setChannel] = useState<Channel>('email');
  const [contact, setContact] = useState('');
  const [name, setName] = useState('');
  const [topic, setTopic] = useState<TopicKey>('all');
  const [submitted, setSubmitted] = useState<StoredSubscription | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const copy =
    lang === 'en'
      ? {
          eyebrow: 'DAILY M&A INTELLIGENCE & DEAL ALERTS',
          title: 'Subscribe via Email or Zalo for Daily Institutional M&A Briefings',
          subtitle:
            'Receive 2 curated Vietnam & Global M&A analyses every day alongside private off-market deal alerts directly from DaiChungCapital’s advisory desk.',
          tabEmail: 'Subscribe via Email',
          tabZalo: 'Subscribe via Zalo',
          nameLabel: 'Full Name / Organization (Optional)',
          namePlaceholder: 'e.g. Nguyen Minh · Managing Partner',
          emailLabel: 'Work Email Address *',
          emailPlaceholder: 'name@company.com',
          zaloLabel: 'Zalo Phone Number *',
          zaloPlaceholder: 'e.g. 0906 060 036',
          topicLabel: 'Focus Coverage',
          topics: {
            all: 'All Briefings (2/day)',
            vietnam: 'Vietnam M&A',
            global: 'Global Mega-Deals',
            pipeline: 'Exclusive Deal Pipeline',
          },
          submitEmail: 'Activate Daily Email Briefing',
          submitZalo: 'Register & Connect via Zalo',
          directZaloTitle: 'Instant 1-Click Zalo Channel',
          directZaloDesc:
            'Prefer receiving daily M&A summaries and private blind teasers directly on Zalo? Connect with our Executive Desk immediately.',
          directZaloBtn: 'Open Zalo (0906060036)',
          copyShareBtn: 'Copy Subscribe Link for Clients',
          copiedShareBtn: 'Copied Link!',
          privacyNote: 'Strict confidentiality · Zero spam · Unsubscribe anytime.',
          successTitle: 'Subscription Confirmed',
          successDescEmail:
            'Your daily M&A briefing subscription has been registered. You can also send a 1-click confirmation note directly to ceo@daichungproperties.com to prioritize your inbox.',
          successDescZalo:
            'Your Zalo number has been registered for daily M&A briefings. Click below to message our Zalo Desk (0906060036) so we can activate instant broadcast delivery.',
          refLabel: 'Reference Code',
          confirmEmailBtn: 'Send Confirmation to ceo@daichungproperties.com',
          confirmZaloBtn: 'Activate on Zalo Now (0906060036)',
          anotherBtn: 'Register Another Contact',
        }
      : lang === 'zh'
        ? {
            eyebrow: '每日并购情报与独家项目提醒',
            title: '通过 Email 或 Zalo 订阅每日机构级 M&A 研报',
            subtitle:
              '每日获取 2 篇越南及全球权威并购深度解析，并优先接收 DaiChungCapital 投行团队筛选的保密并购项目简报。',
            tabEmail: 'Email 订阅',
            tabZalo: 'Zalo 订阅',
            nameLabel: '姓名 / 机构名称（选填）',
            namePlaceholder: '例如：王先生 · 投资总监',
            emailLabel: '企业邮箱 *',
            emailPlaceholder: 'name@company.com',
            zaloLabel: 'Zalo 手机号 *',
            zaloPlaceholder: '例如：0906 060 036',
            topicLabel: '关注领域',
            topics: {
              all: '全部研报（每日2篇）',
              vietnam: '越南并购动态',
              global: '全球重磅并购',
              pipeline: '独家并购项目',
            },
            submitEmail: '立即开通每日邮件订阅',
            submitZalo: '登记并通过 Zalo 接收',
            directZaloTitle: '一键直连 Zalo 专属频道',
            directZaloDesc:
              '希望直接在 Zalo 接收每日并购简报与保密项目摘要？立即添加我们的执行团队。',
            directZaloBtn: '打开 Zalo (0906060036)',
            copyShareBtn: '复制订阅链接发给客户',
            copiedShareBtn: '已复制链接！',
            privacyNote: '严格保密 · 零垃圾邮件 · 随时退订。',
            successTitle: '订阅登记成功',
            successDescEmail:
              '您的每日并购研报订阅已登记。您可点击下方一键发送确认邮件至 ceo@daichungproperties.com，优先加入发送名单。',
            successDescZalo:
              '您的 Zalo 号码已登记。点击下方直接联系 Zalo 专线 (0906060036) 即可即时开通每日推送。',
            refLabel: '登记编号',
            confirmEmailBtn: '发送确认至 ceo@daichungproperties.com',
            confirmZaloBtn: '立即打开 Zalo 开通 (0906060036)',
            anotherBtn: '登记其他联系方式',
          }
        : {
            eyebrow: 'BẢN TIN M&A ĐỊNH CHẾ HẰNG NGÀY · EMAIL & ZALO',
            title: 'Đăng ký nhận Tin tức M&A & Cơ hội Thương vụ qua Email hoặc Zalo',
            subtitle:
              'Cập nhật đều đặn 2 bài phân tích M&A Việt Nam & Quốc tế chuyên sâu mỗi ngày cùng danh mục thương vụ chuyển nhượng bảo mật từ Ban Tư vấn DaiChungCapital.',
            tabEmail: 'Đăng ký qua Email',
            tabZalo: 'Đăng ký qua Zalo',
            nameLabel: 'Họ tên / Doanh nghiệp (Tùy chọn)',
            namePlaceholder: 'VD: Nguyễn Minh · Giám đốc Đầu tư',
            emailLabel: 'Địa chỉ Email nhận bản tin *',
            emailPlaceholder: 'ceo@doanhnghiep.com',
            zaloLabel: 'Số điện thoại Zalo nhận bản tin *',
            zaloPlaceholder: 'VD: 0906 060 036',
            topicLabel: 'Nội dung quan tâm',
            topics: {
              all: 'Trọn bộ (2 bài/ngày)',
              vietnam: 'M&A Việt Nam',
              global: 'M&A Quốc tế',
              pipeline: 'Deal Pipeline Độc quyền',
            },
            submitEmail: 'Đăng ký nhận bản tin qua Email',
            submitZalo: 'Đăng ký & Kết nối kênh Zalo',
            directZaloTitle: 'Kênh Zalo Trực tiếp (1 chạm)',
            directZaloDesc:
              'Khách hàng & đối tác có thể kết nối trực tiếp Zalo Executive Desk để nhận bản tin M&A mỗi ngày và tài liệu Blind Teaser bảo mật.',
            directZaloBtn: 'Kết nối Zalo (0906060036)',
            copyShareBtn: 'Sao chép link mời khách đăng ký',
            copiedShareBtn: 'Đã sao chép link!',
            privacyNote: 'Cam kết bảo mật thông tin tuyệt đối · Không spam · Hủy đăng ký bất cứ lúc nào.',
            successTitle: 'Đăng ký theo dõi thành công',
            successDescEmail:
              'Thông tin đăng ký nhận bản tin M&A hằng ngày của Quý vị đã được ghi nhận. Quý vị có thể bấm nút bên dưới để gửi xác nhận trực tiếp tới ceo@daichungproperties.com.',
            successDescZalo:
              'Số Zalo của Quý vị đã được ghi nhận. Bấm nút bên dưới để mở Zalo (0906060036) kích hoạt nhận bản tin M&A tự động ngay lập tức.',
            refLabel: 'Mã đăng ký',
            confirmEmailBtn: 'Gửi xác nhận tới ceo@daichungproperties.com',
            confirmZaloBtn: 'Mở Zalo kích hoạt ngay (0906060036)',
            anotherBtn: 'Đăng ký thêm địa chỉ khác',
          };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = contact.trim();
    if (!cleaned) return;

    const record: StoredSubscription = {
      refCode: `DCC-SUB-${Math.floor(1000 + Math.random() * 9000)}`,
      channel,
      contact: cleaned,
      name: name.trim(),
      topic,
      createdAt: new Date().toISOString(),
    };

    try {
      const prevRaw = localStorage.getItem(STORAGE_SUB_KEY);
      const prev: StoredSubscription[] = prevRaw ? JSON.parse(prevRaw) : [];
      localStorage.setItem(STORAGE_SUB_KEY, JSON.stringify([record, ...prev].slice(0, 50)));
    } catch {
      // ignore storage errors
    }

    setSubmitted(record);
    setContact('');
    setName('');
  };

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(SHARE_URL);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(false);
    }
  };

  const buildMailtoHref = (sub: StoredSubscription) => {
    const subject = encodeURIComponent(
      `[DaiChungCapital Subscribe] ${sub.refCode} - ${sub.channel.toUpperCase()} (${sub.contact})`
    );
    const body = encodeURIComponent(
      `Đăng ký nhận bản tin M&A hằng ngày từ DaiChungCapital\n` +
        `- Mã đăng ký: ${sub.refCode}\n` +
        `- Kênh nhận: ${sub.channel.toUpperCase()}\n` +
        `- Thông tin liên hệ: ${sub.contact}\n` +
        `- Họ tên / Tổ chức: ${sub.name || 'N/A'}\n` +
        `- Chuyên mục: ${copy.topics[sub.topic]}\n`
    );
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id={compact ? undefined : 'subscribe'}
      className={compact ? 'mt-14' : 'py-16 sm:py-20 border-t dcc-divider'}
    >
      <div className={compact ? '' : 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'}>
        <div className="rounded-3xl dcc-surface-gold p-6 sm:p-10 lg:p-12 shadow-xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Institutional Value Prop & Quick Zalo / Share Actions */}
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full dcc-badge-gold px-3 py-1 text-[11px] font-mono-finance font-semibold">
                <BellRing className="h-3.5 w-3.5" />
                <span>{copy.eyebrow}</span>
              </div>

              <h2 className="font-serif-luxury text-2xl sm:text-3xl font-semibold dcc-text-primary leading-tight">
                {copy.title}
              </h2>

              <p className="text-sm leading-relaxed dcc-text-muted">{copy.subtitle}</p>

              {/* Direct Zalo Box */}
              <div className="rounded-2xl dcc-surface p-4 sm:p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold dcc-text-primary">
                  <MessageCircle className="h-4 w-4 dcc-text-gold" />
                  <span>{copy.directZaloTitle}</span>
                </div>
                <p className="text-xs leading-relaxed dcc-text-muted">{copy.directZaloDesc}</p>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <a
                    href={ZALO_OFFICIAL_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-gold-gradient px-4 py-2 text-xs font-semibold shadow-sm hover:opacity-95 transition-opacity"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>{copy.directZaloBtn}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyShareLink}
                    className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg dcc-badge-gold px-3.5 py-2 text-xs font-medium hover:opacity-90 transition-opacity"
                  >
                    {copiedLink ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedLink ? copy.copiedShareBtn : copy.copyShareBtn}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Interactive Subscribe Form (Email or Zalo) */}
            <div className="lg:col-span-7">
              <div className="glass-panel rounded-2xl p-6 sm:p-8">
                {submitted ? (
                  <div className="py-6 text-center space-y-4">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full dcc-badge-emerald">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h3 className="font-serif-luxury text-2xl font-semibold dcc-text-primary">
                      {copy.successTitle}
                    </h3>
                    <div className="inline-flex items-center gap-2 rounded-full dcc-badge-gold px-3.5 py-1 text-xs font-mono-finance font-semibold">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>
                        {copy.refLabel}: {submitted.refCode} · {submitted.contact}
                      </span>
                    </div>
                    <p className="max-w-lg mx-auto text-xs sm:text-sm dcc-text-secondary leading-relaxed">
                      {submitted.channel === 'email' ? copy.successDescEmail : copy.successDescZalo}
                    </p>
                    <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                      {submitted.channel === 'email' ? (
                        <a
                          href={buildMailtoHref(submitted)}
                          className="inline-flex items-center gap-2 rounded-xl bg-gold-gradient px-5 py-2.5 text-xs font-semibold shadow-sm"
                        >
                          <Mail className="h-4 w-4" />
                          <span>{copy.confirmEmailBtn}</span>
                        </a>
                      ) : (
                        <a
                          href={ZALO_OFFICIAL_URL}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-gold-gradient px-5 py-2.5 text-xs font-semibold shadow-sm"
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>{copy.confirmZaloBtn}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSubmitted(null)}
                        className="cursor-pointer rounded-xl dcc-badge-gold px-4 py-2.5 text-xs font-semibold"
                      >
                        {copy.anotherBtn}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Channel Switcher: Email vs Zalo */}
                    <div
                      className="grid grid-cols-2 gap-2 rounded-xl p-1 border"
                      style={{
                        backgroundColor: 'var(--bg-pill-group)',
                        borderColor: 'var(--gold-border)',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setChannel('email');
                          setContact('');
                        }}
                        className={`cursor-pointer inline-flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-semibold transition-all ${
                          channel === 'email'
                            ? 'bg-gold-gradient shadow-sm'
                            : 'dcc-text-secondary hover:opacity-90'
                        }`}
                      >
                        <Mail className="h-4 w-4" />
                        <span>{copy.tabEmail}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setChannel('zalo');
                          setContact('');
                        }}
                        className={`cursor-pointer inline-flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-semibold transition-all ${
                          channel === 'zalo'
                            ? 'bg-gold-gradient shadow-sm'
                            : 'dcc-text-secondary hover:opacity-90'
                        }`}
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>{copy.tabZalo}</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-medium dcc-text-secondary mb-1.5">
                          {channel === 'email' ? copy.emailLabel : copy.zaloLabel}
                        </label>
                        <input
                          required
                          type={channel === 'email' ? 'email' : 'tel'}
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder={
                            channel === 'email' ? copy.emailPlaceholder : copy.zaloPlaceholder
                          }
                          className="w-full rounded-xl dcc-input px-3.5 py-2.5 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium dcc-text-secondary mb-1.5">
                          {copy.nameLabel}
                        </label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={copy.namePlaceholder}
                          className="w-full rounded-xl dcc-input px-3.5 py-2.5 text-sm"
                        />
                      </div>
                    </div>

                    {/* Topic Selection */}
                    <div>
                      <span className="block text-xs font-medium dcc-text-secondary mb-2">
                        {copy.topicLabel}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {(['all', 'vietnam', 'global', 'pipeline'] as TopicKey[]).map((key) => {
                          const active = topic === key;
                          return (
                            <button
                              key={key}
                              type="button"
                              onClick={() => setTopic(key)}
                              className={`cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-medium transition-all ${
                                active
                                  ? 'dcc-badge-gold font-semibold'
                                  : 'dcc-inset dcc-text-muted hover:opacity-90'
                              }`}
                            >
                              {copy.topics[key]}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="cursor-pointer w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gold-gradient py-3.5 text-sm font-semibold shadow-[0_8px_28px_rgba(201,164,97,0.28)] transition-transform hover:-translate-y-0.5"
                    >
                      <Send className="h-4 w-4" />
                      <span>{channel === 'email' ? copy.submitEmail : copy.submitZalo}</span>
                    </button>

                    <div className="flex items-center justify-center gap-1.5 text-[11px] dcc-text-muted">
                      <ShieldCheck className="h-3.5 w-3.5 dcc-text-gold shrink-0" />
                      <span>{copy.privacyNote}</span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
