import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tech Stack Mindmap",
  description: "기술 스택을 영역별로 시각화하고 정리하는 학습용 마인드맵",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="h-full antialiased">{children}</body>
    </html>
  );
}
