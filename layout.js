import './globals.css';

export const metadata = {
  metadataBase: new URL('https://asia-connect.vercel.app'),
  title: 'AsiaConnect｜茨城県の中小企業向け 社長の外部右腕サービス',
  description:
    'AsiaConnectは、茨城県の中小・中堅オーナー企業向けに、社長の下で動く外部右腕として、経営課題の整理、AI活用、資料作成、人材、ホームページ制作、海外支援まで伴走します。',
  keywords: [
    'AsiaConnect',
    '茨城県',
    '中小企業',
    '外部右腕',
    '経営支援',
    '社長の右腕',
    '特定技能',
    '人材紹介',
    'AI活用',
    '海外展開',
    '坂東市',
  ],
  authors: [{ name: '鶴巻稜久' }],
  openGraph: {
    title: 'AsiaConnect｜社長の意思決定を支援する外部右腕',
    description:
      '上からのコンサルではなく、社長のそばで動く外部社員として、課題整理・人材・AI活用・資料作成・HP・海外支援まで伴走します。',
    type: 'website',
    locale: 'ja_JP',
    siteName: 'AsiaConnect',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: '合同会社 Asia Connect',
              alternateName: 'AsiaConnect',
              description:
                '社長の意思決定を支援する外部右腕。茨城県の中小・中堅オーナー企業向けに、経営課題の整理から実務支援までを行う会社です。',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '逆井2829-5',
                addressLocality: '坂東市',
                addressRegion: '茨城県',
                postalCode: '306-0504',
                addressCountry: 'JP',
              },
              telephone: '080-2551-8334',
              email: 'info8412rt@gmail.com',
              founder: {
                '@type': 'Person',
                name: '鶴巻稜久',
              },
              areaServed: '茨城県',
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
