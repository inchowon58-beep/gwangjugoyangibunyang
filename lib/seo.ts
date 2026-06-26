export const siteUrl = "https://gwangjugoyangibunyang.vercel.app";

export const targetKeywords = ['광주고양이분양', '광주 고양이', '광주 고양이샵', '광주 고양이분양 가격', '광주 펫샵'] as const;

export const siteTitle = "광주고양이분양, 건강하고 사랑스러운 가족을 만나는 곳";

export const siteDescription =
  "광주고양이분양 전문 캐터리에서 체계적으로 관리된 건강한 고양이를 분양합니다. 전문 상담과 책임감 있는 사후 관리로 행복한 반려 생활을 시작하세요.";

export function getStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "광주고양이분양",
        description: siteDescription,
        inLanguage: "ko-KR",
        telephone: "0505-464-1004",
        knowsAbout: [...targetKeywords],
      },
    ],
  };
}
