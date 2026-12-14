import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const manrope = localFont({
  src: "./fonts/manrope.woff2",
  variable: "--manrope",
  weight: "200 800",
  display: "swap",
});
const title = "Shwetanshu Sood · AI Engineer & Full-Stack Developer";
const description =
  "Explore Shwetanshu Sood’s work in machine learning, data analysis and full-stack development, from research agents to business reporting tools.";

export const metadata: Metadata = {
  metadataBase: new URL("https://shwetanshuportfolio.vercel.app"),
  title,
  description,
  authors: [{ name: "Shwetanshu Sood" }],
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};
export const viewport: Viewport = { themeColor: "#f7f8fa" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={manrope.variable}>
      <body>{children}</body>
    </html>
  );
}
