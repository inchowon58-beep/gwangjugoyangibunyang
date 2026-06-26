import type { Metadata } from "next";
import {
  getStructuredData,
  siteUrl,
} from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://gwangjugoyangibunyang.vercel.app"),
  title: "광주고양이분양, 건강하고 사랑스러운 가족을 만나는 곳",
  description: "광주고양이분양 전문 캐터리에서 체계적으로 관리된 건강한 고양이를 분양합니다. 전문 상담과 책임감 있는 사후 관리로 행복한 반려 생활을 시작하세요.",
  keywords: ["광주고양이분양", "광주 고양이", "광주 고양이샵", "광주 고양이분양 가격", "광주 펫샵"],
  authors: [{ name: "광주고양이분양" }],
  creator: "광주고양이분양",
  publisher: "광주고양이분양",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "https://gwangjugoyangibunyang.vercel.app",
    siteName: "광주고양이분양",
    title: "광주고양이분양, 건강하고 사랑스러운 가족을 만나는 곳",
    description: "광주고양이분양 전문 캐터리에서 체계적으로 관리된 건강한 고양이를 분양합니다. 전문 상담과 책임감 있는 사후 관리로 행복한 반려 생활을 시작하세요.",
    images: [{ url: "/https://gwangjugoyangibunyang.vercel.app/images/landing/gwangjugoyangibunyang/\uba54\uc778\ucfe4\ubd84\uc591KakaoTalk_20260509_154040995_02.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "광주고양이분양, 건강하고 사랑스러운 가족을 만나는 곳",
    description: "광주고양이분양 전문 캐터리에서 체계적으로 관리된 건강한 고양이를 분양합니다. 전문 상담과 책임감 있는 사후 관리로 행복한 반려 생활을 시작하세요.",
    images: ["/https://gwangjugoyangibunyang.vercel.app/images/landing/gwangjugoyangibunyang/\uba54\uc778\ucfe4\ubd84\uc591KakaoTalk_20260509_154040995_02.jpg"],
  },
  alternates: {
    canonical: "https://gwangjugoyangibunyang.vercel.app",
  },
  category: "광주고양이분양",
  verification: {
    other: {
      "naver-site-verification": "PENDING",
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
        <meta name="naver-site-verification" content="PENDING" />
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
