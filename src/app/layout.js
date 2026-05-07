import { Playfair_Display, Noto_Sans_KR, Noto_Serif_KR } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const notoSans = Noto_Sans_KR({
  variable: "--font-noto-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const notoSerif = Noto_Serif_KR({
  variable: "--font-noto-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export const metadata = {
  title: "M B Tea I",
  description: "마음을 읽는 20가지 대화, 당신과 어울리는 차를 찾아보세요.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="ko"
      className={`${playfair.variable} ${notoSans.variable} ${notoSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#F9F7F3] text-gray-800 transition-colors duration-500">
        {children}
      </body>
    </html>
  );
}
