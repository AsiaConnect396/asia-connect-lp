'use client';

import { useState } from 'react';
import {
  IconPeople,
  IconProfit,
  IconExit,
  IconAI,
  IconSuccessor,
  IconCompass,
  IconClipboard,
  IconGlobalPerson,
  IconCalendar,
  IconDocument,
  IconAutomation,
  IconWebsite,
  IconVideo,
  IconHandshake,
  IconGlobe,
  IconPhone,
  IconMail,
  IconPin,
  IconCheck,
  IconCross,
} from '@/components/Icons';

/* ----------------------------------------------------------------
   Shared building blocks
   ---------------------------------------------------------------- */

function SectionEyebrow({ children }) {
  return <p className="eyebrow mb-3 uppercase">{children}</p>;
}

function SectionHeading({ children, center = false }) {
  return (
    <h2
      className={
        'text-[26px] sm:text-[32px] font-bold leading-snug tracking-wide text-navy ' +
        (center ? 'text-center' : '')
      }
    >
      {children}
    </h2>
  );
}

function HairlineRule({ className = '' }) {
  return <div className={'h-px w-full bg-hairline ' + className} />;
}

/* ----------------------------------------------------------------
   Header
   ---------------------------------------------------------------- */

function Header() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { href: '#services', label: 'サービス' },
    { href: '#pricing', label: '料金' },
    { href: '#contact', label: 'お問い合わせ' },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-hairline bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-content items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border-[1.6px] border-navy">
            <span className="block h-3.5 w-3.5 rounded-full border-[1.6px] border-navy" />
          </span>
          <span className="text-[19px] font-bold tracking-wide text-navy">
            AsiaConnect
          </span>
        </a>

        <nav className="hidden items-center gap-9 sm:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14px] tracking-wide text-navy/80 transition hover:text-navy"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-sm border border-navy bg-navy px-5 py-2.5 text-[13px] font-semibold tracking-widest text-white transition hover:bg-navy-mid"
          >
            無料で相談する
          </a>
        </nav>

        <button
          aria-label="メニューを開く"
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] sm:hidden"
        >
          <span
            className={
              'block h-px w-6 bg-navy transition ' +
              (open ? 'translate-y-[6px] rotate-45' : '')
            }
          />
          <span
            className={'block h-px w-6 bg-navy transition ' + (open ? 'opacity-0' : '')}
          />
          <span
            className={
              'block h-px w-6 bg-navy transition ' +
              (open ? '-translate-y-[6px] -rotate-45' : '')
            }
          />
        </button>
      </div>

      {open && (
        <nav className="border-t border-hairline bg-white px-5 pb-5 sm:hidden">
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.href} className="border-b border-hairline">
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3.5 text-[15px] text-navy"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-4 block rounded-sm bg-navy px-5 py-3 text-center text-[13px] font-semibold tracking-widest text-white"
          >
            無料で相談する
          </a>
        </nav>
      )}
    </header>
  );
}

/* ----------------------------------------------------------------
   1. First View（名刺の表面と同じ世界観）
   ---------------------------------------------------------------- */

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-white pt-32 sm:pt-40">
      <div className="mx-auto grid max-w-content gap-14 px-5 pb-20 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-10 lg:pb-28">
        {/* Left: copy */}
        <div className="fade-up">
          <p className="eyebrow mb-5 uppercase">Asia Connect ｜ 茨城県 坂東市</p>
          <h1 className="text-[30px] font-bold leading-[1.5] tracking-wide text-navy sm:text-[40px] lg:text-[44px]">
            社長の意思決定を
            <br />
            支援する<span className="mark-navy">外部右腕</span>
          </h1>

          <p className="mt-7 max-w-xl text-[15px] leading-[2] text-navy/70 sm:text-[16px]">
            上からのコンサルではなく、社長のそばで動く外部社員として、
            課題整理・人材・AI活用・資料作成・HP・海外支援まで伴走します。
          </p>

          <div className="mt-9 space-y-3 border-l-[3px] border-gold/70 pl-5">
            <p className="text-[15px] leading-[1.9] text-navy/80">
              採用だと思っていたら、<span className="mark-gold">利益率</span>の問題だった。
            </p>
            <p className="text-[15px] leading-[1.9] text-navy/80">
              人手不足だと思っていたら、<span className="mark-gold">社長依存</span>の問題だった。
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="rounded-sm bg-navy px-8 py-4 text-center text-[14px] font-semibold tracking-widest text-white transition hover:bg-navy-mid"
            >
              無料で相談する
            </a>
            <a
              href="#services"
              className="rounded-sm border border-navy/30 px-8 py-4 text-center text-[14px] tracking-widest text-navy transition hover:border-navy hover:bg-cream/60"
            >
              サービス内容を見る
            </a>
          </div>
        </div>

        {/* Right: business-card style panel */}
        <div className="fade-up lg:justify-self-end">
          <div className="w-full max-w-sm overflow-hidden rounded-md border border-hairline bg-white shadow-card">
            <div className="px-8 pb-8 pt-9">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border-[1.6px] border-navy">
                  <span className="block h-4 w-4 rounded-full border-[1.6px] border-navy" />
                </span>
                <span className="text-[20px] font-bold tracking-wide text-navy">
                  AsiaConnect
                </span>
              </div>
              <p className="mt-2 text-[11px] tracking-[0.2em] text-navy/60">
                社長の意思決定を支援する外部右腕
              </p>

              <HairlineRule className="my-6" />

              <p className="text-[20px] font-semibold tracking-[0.15em] text-navy">
                鶴巻 稜久
              </p>

              <div className="mt-5 space-y-2.5 text-[13px] leading-[1.8] text-navy/70">
                <p>
                  採用だと思っていたら、
                  <br />
                  <span className="mark-gold">利益率</span>の問題だった。
                </p>
                <p>
                  人手不足だと思っていたら、
                  <br />
                  <span className="mark-gold">社長依存</span>の問題だった。
                </p>
              </div>

              <HairlineRule className="my-6" />

              <ul className="space-y-2.5 text-[12.5px] text-navy/70">
                <li className="flex items-center gap-2.5">
                  <IconPhone className="h-7 w-7" />
                  080-2551-8334
                </li>
                <li className="flex items-center gap-2.5">
                  <IconMail className="h-7 w-7" />
                  info8412rt@gmail.com
                </li>
                <li className="flex items-center gap-2.5">
                  <IconPin className="h-7 w-7" />
                  茨城県坂東市逆井2829-5
                </li>
              </ul>
            </div>
            <div className="bg-navy py-3 text-center text-[12px] tracking-[0.2em] text-white/90">
              合同会社 Asia Connect
            </div>
          </div>
        </div>
      </div>

      {/* bottom navy band, echoing the card */}
      <div className="h-2.5 w-full bg-navy" />
    </section>
  );
}

/* ----------------------------------------------------------------
   2. こんなお悩みありませんか？
   ---------------------------------------------------------------- */

function PainPoints() {
  const items = [
    { icon: IconPeople, label: '人が足りない' },
    { icon: IconAI, label: 'AIが気になるが、何から始めればいいかわからない' },
    { icon: IconProfit, label: '利益が残らない' },
    { icon: IconSuccessor, label: '後継者がいない' },
    { icon: IconExit, label: '社長が現場から抜けられない' },
    { icon: IconCompass, label: '会社の方向性に迷っている' },
  ];

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <div className="mb-14 inline-block w-full bg-navy py-5 text-center sm:py-6">
          <h2 className="text-[20px] font-bold tracking-[0.15em] text-white sm:text-[24px]">
            こんなお悩みありませんか？
          </h2>
        </div>

        <div className="grid gap-px overflow-hidden rounded-md border border-hairline bg-hairline sm:grid-cols-2">
          {items.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-5 bg-white px-7 py-7 sm:px-9"
            >
              <Icon />
              <p className="text-[15px] leading-[1.8] text-navy">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   3. でも、本当の課題は別にあるかもしれません。（クリーム帯）
   ---------------------------------------------------------------- */

function Reframe() {
  return (
    <section className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-content px-5 text-center sm:px-8">
        <SectionEyebrow>Reframe the Problem</SectionEyebrow>
        <SectionHeading center>
          でも、本当の課題は
          <br className="sm:hidden" />
          別にあるかもしれません。
        </SectionHeading>
        <p className="mx-auto mt-7 max-w-2xl text-[15px] leading-[2.1] text-navy/70">
          人手不足、採用、売上、利益、後継者。
          <br />
          表面的な悩みの奥には、社長に業務や判断が集中していること、
          幹部が育っていないこと、仕組み化が進んでいないことなど、
          別の課題が隠れている場合があります。
        </p>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   4. AsiaConnectの立ち位置
   ---------------------------------------------------------------- */

function Positioning() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-20">
          <div>
            <SectionEyebrow>Our Position</SectionEyebrow>
            <SectionHeading>
              私たちは、社長に経営を
              <br />
              教える会社ではありません。
            </SectionHeading>
            <HairlineRule className="my-7 max-w-[64px]" />
            <p className="text-[15px] leading-[2.05] text-navy/70">
              AsiaConnectは、社長の下で動く外部右腕として、
              会社の課題を一緒に整理し、必要な実務を形にしていく会社です。
              若い行動力と、海外で長年事業改善に関わってきたパートナーの知見を組み合わせ、
              社長が一人で抱えている業務や悩みを軽くすることを目指します。
            </p>
          </div>

          <div className="rounded-md border border-hairline bg-offwhite/60 p-9 sm:p-12">
            <div className="flex items-start gap-5">
              <IconClipboard className="h-14 w-14" />
              <div>
                <p className="text-[18px] font-semibold leading-relaxed text-navy">
                  社長の近くで、
                  <br />
                  手を動かして支えます。
                </p>
                <p className="mt-4 text-[14px] leading-[1.95] text-navy/65">
                  経営を教えるのではなく、現場に近い実務支援を。
                  資料作成、AI活用、人材、HP、動画、海外支援まで、
                  必要な部分から手伝います。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   5. サービス内容
   ---------------------------------------------------------------- */

function Services() {
  const services = [
    {
      icon: IconClipboard,
      title: '社長の課題整理',
      desc: '社長が一人で抱えている課題を整理し、優先順位を一緒に考えます。',
    },
    {
      icon: IconCalendar,
      title: '月次右腕支援',
      desc: '定期的に社長の下に入り、継続的に実務と意思決定を支えます。',
    },
    {
      icon: IconDocument,
      title: '資料作成・会社案内作成',
      desc: '社外への提案資料、会社案内など必要な資料の作成を支援します。',
    },
    {
      icon: IconAutomation,
      title: 'AIを活用した書類作成・業務効率化',
      desc: 'AIを使って日々の書類作成や業務の手間を減らす仕組みをつくります。',
    },
    {
      icon: IconWebsite,
      title: 'ホームページ制作・改善',
      desc: '名刺や会社の雰囲気に合わせた、信頼感のあるサイトを制作します。',
    },
    {
      icon: IconVideo,
      title: '動画・TikTok支援',
      desc: '採用や認知のための動画制作・SNS運用の立ち上げを支援します。',
    },
    {
      icon: IconHandshake,
      title: '人材紹介・外国人材相談',
      desc: '人手不足の解消に向けて、人材紹介や外国人材の相談に対応します。',
    },
    {
      icon: IconGlobe,
      title: '海外展開・シンガポール関連支援',
      desc: 'シンガポールをはじめとした海外展開の相談、現地連携を支援します。',
    },
  ];

  return (
    <section id="services" className="bg-offwhite/50 py-20 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <div className="mb-14 max-w-2xl">
          <SectionEyebrow>Services</SectionEyebrow>
          <SectionHeading>サービス内容</SectionHeading>
          <p className="mt-5 text-[15px] leading-[1.95] text-navy/65">
            「社長の外部右腕」として、課題整理から実務までを幅広くカバーします。
            必要なものから、必要な分だけご相談いただけます。
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex flex-col gap-5 rounded-md border border-hairline bg-white p-7 transition hover:shadow-cardHover"
            >
              <Icon />
              <div>
                <h3 className="text-[15px] font-semibold leading-snug text-navy">
                  {title}
                </h3>
                <p className="mt-2.5 text-[13px] leading-[1.85] text-navy/60">
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   6. サービスの流れ
   ---------------------------------------------------------------- */

function Flow() {
  const steps = [
    {
      n: 'STEP 1',
      title: '無料ヒアリング',
      desc: 'まずは社長のお悩みを伺います。',
    },
    {
      n: 'STEP 2',
      title: '初期仮説レポート',
      desc: '公開情報とヒアリング内容をもとに、A4 1枚程度で課題仮説を整理します。',
    },
    {
      n: 'STEP 3',
      title: '5万円面談',
      desc: '内容に価値を感じていただけた場合、事前準備を行った上で1時間の面談を行います。',
    },
    {
      n: 'STEP 4',
      title: '右腕支援',
      desc: '必要に応じて、1週間単位または月額で社長の下に入り、課題整理と実務支援を行います。',
    },
    {
      n: 'STEP 5',
      title: '追加支援',
      desc: 'HP制作、資料作成、AI自動化、人材、動画、海外支援などは別途お見積りします。',
    },
  ];

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <div className="mb-14 max-w-2xl">
          <SectionEyebrow>Flow</SectionEyebrow>
          <SectionHeading>サービスの流れ</SectionHeading>
        </div>

        <div className="divide-y divide-hairline border-y border-hairline">
          {steps.map((step, i) => (
            <div
              key={step.n}
              className="grid gap-3 py-8 sm:grid-cols-[140px_1fr] sm:items-baseline sm:gap-8"
            >
              <p className="text-[13px] font-semibold tracking-[0.2em] text-gold">
                {step.n}
              </p>
              <div>
                <h3 className="text-[17px] font-semibold text-navy">{step.title}</h3>
                <p className="mt-2 max-w-2xl text-[14px] leading-[1.9] text-navy/60">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   7. 料金表
   ---------------------------------------------------------------- */

function Pricing() {
  const rows = [
    ['初回ヒアリング', '無料'],
    ['初期仮説レポート', '無料'],
    ['経営面談', '5万円'],
    ['1週間右腕支援', '30万円'],
    ['2週間右腕支援', '60万円'],
    ['3週間右腕支援', '90万円'],
    ['1ヶ月集中支援', '120万円'],
    ['月次顧問', '月30万円〜'],
    ['HP制作', '5万円〜'],
    ['資料作成', '5万円〜'],
    ['AI書類作成・業務効率化', '10万円〜'],
    ['動画・TikTok支援', '5万円〜'],
    ['海外同行・海外支援', '50万円〜100万円'],
    ['人材紹介・外国人材相談', '個別見積'],
  ];

  return (
    <section id="pricing" className="bg-offwhite/50 py-20 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <div className="mb-14 max-w-2xl">
          <SectionEyebrow>Pricing</SectionEyebrow>
          <SectionHeading>料金表</SectionHeading>
        </div>

        <div className="overflow-hidden rounded-md border border-hairline bg-white">
          <table className="w-full border-collapse text-left">
            <tbody>
              {rows.map(([label, price], i) => (
                <tr
                  key={label}
                  className={i !== rows.length - 1 ? 'border-b border-hairline' : ''}
                >
                  <th className="w-1/2 px-6 py-4 text-[14px] font-medium text-navy/80 sm:px-9 sm:text-[15px]">
                    {label}
                  </th>
                  <td className="px-6 py-4 text-[15px] font-semibold text-navy sm:px-9 sm:text-[16px]">
                    {price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 space-y-2.5 border-l-[3px] border-hairline pl-6 text-[13px] leading-[1.9] text-navy/55">
          <p>
            ※ 月額顧問は、常駐社員として1ヶ月勤務するものではありません。
            限られた時間で高いアウトプットを出す外部右腕支援です。
          </p>
          <p>
            ※ 制作物、外注費、専門家費用、交通費、海外出張費などは別途お見積りとなります。
          </p>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   8. パートナー紹介
   ---------------------------------------------------------------- */

function Partner() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-16">
          <div>
            <SectionEyebrow>Partner</SectionEyebrow>
            <SectionHeading>
              海外経験を持つ
              <br />
              パートナーと連携
            </SectionHeading>
          </div>

          <div className="rounded-md border border-hairline bg-offwhite/50 p-8 sm:p-10">
            <div className="flex items-start gap-5">
              <IconGlobalPerson className="h-14 w-14" />
              <div>
                <p className="text-[14px] font-semibold tracking-wide text-navy">
                  パートナー｜海外在住38年
                </p>
                <p className="mt-3 text-[14px] leading-[2] text-navy/65">
                  AsiaConnectには、シンガポールを拠点に、海外で長年企業経営・事業改善に関わってきた日本人パートナーがいます。
                  総合商社、米国企業、海外事業、ファミリーオフィス領域での経験をもとに、
                  現場で伺った内容を整理し、社長にとって現実的な改善案を一緒に考えます。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   9. 対象企業 / 10. お受けできないこと
   ---------------------------------------------------------------- */

function FitAndScope() {
  const fits = [
    '従業員10名以上のオーナー企業',
    '社長が現場と経営を両方見ている会社',
    '後継者、幹部、人材に課題がある会社',
    '採用や外国人材に関心がある会社',
    'HP、SNS、AI活用、資料作成を改善したい会社',
    '将来の成長や引き継ぎを考えている会社',
  ];

  const cannots = [
    '違法または法令に反する業務',
    '虚偽書類の作成',
    '反社会的な取引',
    '名義貸し',
    '不法投棄などの違法行為',
    '契約範囲を超える長時間の常駐業務',
    '成果保証を前提とした依頼',
  ];

  return (
    <section className="bg-offwhite/50 py-20 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-12">
          {/* Fit */}
          <div>
            <SectionEyebrow>Who We Help</SectionEyebrow>
            <SectionHeading>このような会社に向いています</SectionHeading>
            <ul className="mt-8 space-y-4">
              {fits.map((item) => (
                <li key={item} className="flex items-start gap-4">
                  <IconCheck className="mt-0.5 h-9 w-9" />
                  <span className="text-[14.5px] leading-[1.85] text-navy/75">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Out of scope */}
          <div>
            <SectionEyebrow>Out of Scope</SectionEyebrow>
            <SectionHeading>お受けできないこと</SectionHeading>
            <ul className="mt-8 space-y-4">
              {cannots.map((item) => (
                <li key={item} className="flex items-start gap-4">
                  <IconCross className="mt-0.5 h-9 w-9" />
                  <span className="text-[14.5px] leading-[1.85] text-navy/75">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   11. お問い合わせ
   ---------------------------------------------------------------- */

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // 見た目のみ。本番では API Route や外部フォームサービスへ接続してください。
    setSubmitted(true);
  }

  return (
    <section id="contact" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionEyebrow>Contact</SectionEyebrow>
            <SectionHeading>
              まずは、社長のお話を
              <br />
              聞かせてください。
            </SectionHeading>
            <p className="mt-6 max-w-md text-[15px] leading-[2.05] text-navy/65">
              いきなり契約ではなく、まずは無料でお話を伺い、
              御社にとって何ができそうかを1枚に整理します。
            </p>

            <HairlineRule className="my-9 max-w-xs" />

            <ul className="space-y-5 text-[14px] text-navy/75">
              <li className="flex items-center gap-4">
                <IconPhone className="h-11 w-11" />
                <div>
                  <p className="text-[11px] tracking-[0.2em] text-gold">TEL</p>
                  <p className="mt-0.5 font-medium text-navy">080-2551-8334</p>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <IconMail className="h-11 w-11" />
                <div>
                  <p className="text-[11px] tracking-[0.2em] text-gold">MAIL</p>
                  <p className="mt-0.5 font-medium text-navy">info8412rt@gmail.com</p>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <IconPin className="h-11 w-11" />
                <div>
                  <p className="text-[11px] tracking-[0.2em] text-gold">ADDRESS</p>
                  <p className="mt-0.5 font-medium text-navy">茨城県坂東市逆井2829-5</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="rounded-md border border-hairline bg-offwhite/40 p-7 sm:p-10">
            {submitted ? (
              <div className="flex h-full min-h-[360px] flex-col items-center justify-center text-center">
                <IconCheck className="h-14 w-14" />
                <p className="mt-5 text-[16px] font-semibold text-navy">
                  お問い合わせありがとうございます。
                </p>
                <p className="mt-2 max-w-xs text-[13.5px] leading-[1.9] text-navy/60">
                  内容を確認のうえ、担当よりご連絡いたします。
                  今しばらくお待ちください。
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="会社名" name="company" placeholder="例）株式会社〇〇工業" required />
                  <Field label="お名前" name="name" placeholder="例）山田 太郎" required />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    label="電話番号"
                    name="tel"
                    type="tel"
                    placeholder="例）080-0000-0000"
                    required
                  />
                  <Field
                    label="メールアドレス"
                    name="email"
                    type="email"
                    placeholder="例）info@example.com"
                    required
                  />
                </div>
                <div>
                  <label className="mb-2 block text-[13px] font-medium tracking-wide text-navy/80">
                    相談内容
                    <span className="ml-1 text-gold">※</span>
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="現在のお悩みや、ご相談されたい内容をご記入ください。"
                    className="w-full rounded-sm border border-hairline bg-white px-4 py-3 text-[14px] text-navy outline-none transition placeholder:text-navy/30 focus:border-navy"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-sm bg-navy px-8 py-4 text-[14px] font-semibold tracking-widest text-white transition hover:bg-navy-mid sm:w-auto"
                >
                  無料相談する
                </button>

                <p className="text-[12px] leading-[1.8] text-navy/45">
                  ※ 現在こちらのフォームは見た目のみのデモです。送信機能は別途ご準備のうえ有効化いたします。
                  お急ぎの場合はお電話・メールにて直接ご連絡ください。
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = 'text', placeholder, required }) {
  return (
    <div>
      <label className="mb-2 block text-[13px] font-medium tracking-wide text-navy/80">
        {label}
        {required && <span className="ml-1 text-gold">※</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-sm border border-hairline bg-white px-4 py-3 text-[14px] text-navy outline-none transition placeholder:text-navy/30 focus:border-navy"
      />
    </div>
  );
}

/* ----------------------------------------------------------------
   Footer（名刺下部の濃紺帯と同じ世界観）
   ---------------------------------------------------------------- */

function Footer() {
  return (
    <footer className="bg-navy py-14 text-white">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border-[1.6px] border-white/70">
              <span className="block h-4 w-4 rounded-full border-[1.6px] border-white/70" />
            </span>
            <div>
              <p className="text-[17px] font-bold tracking-wide">合同会社 Asia Connect</p>
              <p className="mt-1 text-[12px] tracking-[0.15em] text-white/55">
                代表 鶴巻 稜久
              </p>
            </div>
          </div>

          <div className="space-y-1.5 text-[13px] leading-[1.9] text-white/65">
            <p>TEL　080-2551-8334</p>
            <p>MAIL　info8412rt@gmail.com</p>
            <p>茨城県坂東市逆井2829-5</p>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-[11px] tracking-wide text-white/35">
          © {new Date().getFullYear()} Asia Connect. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

/* ----------------------------------------------------------------
   Page
   ---------------------------------------------------------------- */

export default function Home() {
  return (
    <main className="overflow-x-hidden bg-white">
      <Header />
      <Hero />
      <PainPoints />
      <Reframe />
      <Positioning />
      <Services />
      <Flow />
      <Pricing />
      <Partner />
      <FitAndScope />
      <Contact />
      <Footer />
    </main>
  );
}
