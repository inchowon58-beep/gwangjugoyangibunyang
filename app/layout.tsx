import type { Metadata } from "next";
import {
  getStructuredData,
  siteUrl,
} from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://kuangjucat.dmcmusic.co.kr"),
  title: "광주고양이분양, 건강하고 사랑스러운 가족을 만나는 곳",
  description: "광주고양이분양 전문 캐터리에서 체계적으로 관리된 건강한 고양이를 분양합니다. 전문 상담과 책임감 있는 사후 관리로 행복한 반려 생활을 시작하세요.",
  keywords: ["https://kuangjucat.dmcmusic.co.kr/"],
  authors: [{ name: "https://kuangjucat.dmcmusic.co.kr/" }],
  creator: "https://kuangjucat.dmcmusic.co.kr/",
  publisher: "https://kuangjucat.dmcmusic.co.kr/",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "https://kuangjucat.dmcmusic.co.kr",
    siteName: "https://kuangjucat.dmcmusic.co.kr/",
    title: "광주고양이분양, 건강하고 사랑스러운 가족을 만나는 곳",
    description: "광주고양이분양 전문 캐터리에서 체계적으로 관리된 건강한 고양이를 분양합니다. 전문 상담과 책임감 있는 사후 관리로 행복한 반려 생활을 시작하세요.",
    images: [{ url: "/images/landing-01.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "광주고양이분양, 건강하고 사랑스러운 가족을 만나는 곳",
    description: "광주고양이분양 전문 캐터리에서 체계적으로 관리된 건강한 고양이를 분양합니다. 전문 상담과 책임감 있는 사후 관리로 행복한 반려 생활을 시작하세요.",
    images: ["/images/landing-01.jpg"],
  },
  alternates: {
    canonical: "https://kuangjucat.dmcmusic.co.kr",
  },
  category: "https://kuangjucat.dmcmusic.co.kr/",
  verification: {
    other: {
      "naver-site-verification": "ac30fe03603ce7971f58d213bfb0cce47c472638",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = getStructuredData();

  return (
    <html lang="ko">
      <head>
        <meta name="naver-site-verification" content="ac30fe03603ce7971f58d213bfb0cce47c472638" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body className="font-sans pb-safe-floating lg:pb-0">{children}</body>
    </html>
  );
}
