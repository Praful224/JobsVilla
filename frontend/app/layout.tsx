import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JobsVilla - Tech Jobs, Mentorship, and Mock Interviews",
  description:
    "Discover daily tech jobs, join Telegram alerts, and build your career roadmap with JobsVilla."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
