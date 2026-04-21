import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bipolar Factory — AI Systems Lab",
  description:
    "We build systems that think, adapt, and scale. AI-first engineering at the edge of possibility.",
  keywords: "AI, machine learning, systems engineering, neural networks, bipolar factory",
  openGraph: {
    title: "Bipolar Factory — AI Systems Lab",
    description: "We build systems that think, adapt, and scale.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="noise">{children}</body>
    </html>
  );
}
