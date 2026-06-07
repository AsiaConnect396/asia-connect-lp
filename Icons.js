// Thin line-drawn icons in the same spirit as the AsiaConnect business card:
// simple navy strokes, no fills, no emoji, wrapped in a soft circle.
// All icons accept a `className` for the wrapping circle and inherit color via currentColor.

function IconShell({ children, className = '' }) {
  return (
    <span
      className={
        'inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-navy/15 bg-white ' +
        className
      }
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#001B5E"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {children}
      </svg>
    </span>
  );
}

/* 人が足りない：人のアウトライン２体 */
export function IconPeople(props) {
  return (
    <IconShell {...props}>
      <circle cx="8.2" cy="7.2" r="2.4" />
      <path d="M3.6 18c.3-2.6 2.2-4.2 4.6-4.2s4.3 1.6 4.6 4.2" />
      <circle cx="16" cy="6.4" r="1.9" />
      <path d="M14 18c.2-2.1 1.6-3.5 3.5-3.6" />
    </IconShell>
  );
}

/* 利益が残らない：右肩下がりの棒グラフ */
export function IconProfit(props) {
  return (
    <IconShell {...props}>
      <path d="M4 19h16" />
      <rect x="5.5" y="9" width="2.6" height="8" />
      <rect x="10.7" y="11.5" width="2.6" height="5.5" />
      <rect x="15.9" y="13.5" width="2.6" height="3.5" />
      <path d="M5 7.2 9.5 5l4 1.6L19 4" />
      <path d="M15.6 4.2 19 4l.2 3.3" />
    </IconShell>
  );
}

/* 社長が現場から抜けられない：人が出口に向かう */
export function IconExit(props) {
  return (
    <IconShell {...props}>
      <circle cx="8.5" cy="6.6" r="2.1" />
      <path d="M5.4 19c.3-2.6 1.6-4.5 3.7-5" />
      <path d="M12.4 16h6.2" />
      <path d="M15.8 13.2 18.8 16l-3 2.8" />
    </IconShell>
  );
}

/* AIが気になる：丸の中に簡潔な脳/回路パターン */
export function IconAI(props) {
  return (
    <IconShell {...props}>
      <circle cx="12" cy="12" r="4.4" />
      <path d="M12 7.6v1.4M12 15v1.4M7.6 12H9M15 12h1.4" />
      <path d="M9 9.4l1 1M14 13.6l1 1M15 9.4l-1 1M10 13.6l-1 1" />
    </IconShell>
  );
}

/* 後継者がいない：人＋点線の人（不在を示す） */
export function IconSuccessor(props) {
  return (
    <IconShell {...props}>
      <circle cx="8" cy="7" r="2.3" />
      <path d="M4.6 18.2c.3-2.5 1.7-4 3.4-4.3" />
      <circle cx="16.4" cy="7.4" r="2" strokeDasharray="2.2 2.2" />
      <path d="M13.4 18c.3-2.2 1.6-3.7 3-4" strokeDasharray="2.2 2.2" />
    </IconShell>
  );
}

/* 会社の方向性に迷っている：道標（サインポスト） */
export function IconCompass(props) {
  return (
    <IconShell {...props}>
      <circle cx="12" cy="12" r="7" />
      <path d="M14.6 9.4 13 13l-3.6 1.6L11 11l3.6-1.6Z" />
    </IconShell>
  );
}

/* 課題整理（バッジ）：チェックリスト */
export function IconClipboard(props) {
  return (
    <IconShell {...props}>
      <rect x="6" y="4.6" width="12" height="15" rx="1.6" />
      <path d="M9.2 4.2h5.6a1 1 0 0 1 1 1v1.2H8.2V5.2a1 1 0 0 1 1-1Z" />
      <path d="m9 12 1.6 1.6L14 10" />
      <path d="M9 16.4h6" />
    </IconShell>
  );
}

/* パートナー：地球と人 */
export function IconGlobalPerson(props) {
  return (
    <IconShell {...props}>
      <circle cx="9" cy="7" r="2.3" />
      <path d="M5.4 18.4c.3-2.6 1.7-4.3 3.6-4.6" />
      <circle cx="16.4" cy="14.6" r="3.6" />
      <path d="M12.8 14.6h7.2M16.4 11v7.2" />
      <path d="M14.2 12.4c1.4 1 3 1 4.4 0M14.2 16.8c1.4-1 3-1 4.4 0" />
    </IconShell>
  );
}

/* 月次右腕支援：カレンダー */
export function IconCalendar(props) {
  return (
    <IconShell {...props}>
      <rect x="4.6" y="5.4" width="14.8" height="14" rx="1.6" />
      <path d="M4.6 9.6h14.8" />
      <path d="M8.2 4v3M15.8 4v3" />
      <path d="M8 13h2M11.5 13h2M15 13h2M8 16.4h2M11.5 16.4h2" />
    </IconShell>
  );
}

/* 資料作成：書類とペン */
export function IconDocument(props) {
  return (
    <IconShell {...props}>
      <path d="M7 4.4h7l3.6 3.6V19a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V5.4a1 1 0 0 1 1-1Z" />
      <path d="M14 4.4V8h3.6" />
      <path d="M9 12h6M9 14.6h6M9 17.2h4" />
    </IconShell>
  );
}

/* AI業務効率化：歯車とスパーク */
export function IconAutomation(props) {
  return (
    <IconShell {...props}>
      <circle cx="11" cy="12" r="3.4" />
      <path d="M11 6.4V8M11 16v1.6M6.4 12H8M14 12h1.6M7.7 7.7l1.1 1.1M13.2 13.2l1.1 1.1M7.7 16.3l1.1-1.1M13.2 10.8l1.1-1.1" />
      <path d="m17.6 6.4.7 1.6 1.6.7-1.6.7-.7 1.6-.7-1.6-1.6-.7 1.6-.7Z" />
    </IconShell>
  );
}

/* HP制作：ブラウザウィンドウ */
export function IconWebsite(props) {
  return (
    <IconShell {...props}>
      <rect x="4.4" y="5.6" width="15.2" height="12.8" rx="1.6" />
      <path d="M4.4 9h15.2" />
      <circle cx="6.6" cy="7.3" r="0.5" fill="#001B5E" stroke="none" />
      <circle cx="8.2" cy="7.3" r="0.5" fill="#001B5E" stroke="none" />
      <path d="M8 13.2h8M8 15.6h5" />
    </IconShell>
  );
}

/* 動画・TikTok支援：再生ボタン */
export function IconVideo(props) {
  return (
    <IconShell {...props}>
      <rect x="4.6" y="6" width="14.8" height="12" rx="2" />
      <path d="M10.4 9.4 14.6 12l-4.2 2.6Z" />
    </IconShell>
  );
}

/* 人材紹介：握手 */
export function IconHandshake(props) {
  return (
    <IconShell {...props}>
      <path d="M3.6 11.4 7 8.6c.6-.5 1.5-.5 2 .1l1 1.1" />
      <path d="M20.4 11.4 17 8.6c-.6-.5-1.5-.5-2 .1l-1 1.1" />
      <path d="m10 9.8 2 2-2.4 2.4a1.3 1.3 0 0 1-1.9 0v0a1.3 1.3 0 0 1 0-1.9z" />
      <path d="m14 9.8-2 2 2.4 2.4a1.3 1.3 0 0 0 1.9 0v0a1.3 1.3 0 0 0 0-1.9z" />
      <path d="M7 8.6 4.6 11M17 8.6 19.4 11" />
    </IconShell>
  );
}

/* 海外展開：飛行機と地球 */
export function IconGlobe(props) {
  return (
    <IconShell {...props}>
      <circle cx="12" cy="12" r="7.2" />
      <path d="M4.8 12h14.4M12 4.8c1.8 2 2.8 4.5 2.8 7.2s-1 5.2-2.8 7.2c-1.8-2-2.8-4.5-2.8-7.2s1-5.2 2.8-7.2Z" />
    </IconShell>
  );
}

/* 電話 */
export function IconPhone(props) {
  return (
    <IconShell {...props}>
      <path d="M7.2 4.6h2l1 3-1.5 1.4a10.4 10.4 0 0 0 4.3 4.3l1.4-1.5 3 1v2a1.4 1.4 0 0 1-1.5 1.4 14.8 14.8 0 0 1-12.1-12A1.4 1.4 0 0 1 7.2 4.6Z" />
    </IconShell>
  );
}

/* メール */
export function IconMail(props) {
  return (
    <IconShell {...props}>
      <rect x="4.4" y="6" width="15.2" height="12" rx="1.6" />
      <path d="m5 7.2 7 5.4 7-5.4" />
    </IconShell>
  );
}

/* 場所ピン */
export function IconPin(props) {
  return (
    <IconShell {...props}>
      <path d="M12 20s6-5.4 6-9.8A6 6 0 0 0 6 10.2C6 14.6 12 20 12 20Z" />
      <circle cx="12" cy="10.2" r="2" />
    </IconShell>
  );
}

/* チェック（対象企業リスト用、丸囲み） */
export function IconCheck(props) {
  return (
    <IconShell {...props}>
      <circle cx="12" cy="12" r="7.2" />
      <path d="m8.6 12.2 2.2 2.2 4.6-4.8" />
    </IconShell>
  );
}

/* バツ（お受けできないこと用、丸囲み） */
export function IconCross(props) {
  return (
    <IconShell {...props}>
      <circle cx="12" cy="12" r="7.2" />
      <path d="m9.2 9.2 5.6 5.6M14.8 9.2l-5.6 5.6" />
    </IconShell>
  );
}
