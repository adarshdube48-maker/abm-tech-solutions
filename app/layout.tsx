import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "ABM Tech Solutions",
    template: "%s | ABM Tech Solutions",
  },

  description:
    "ABM Tech Solutions provides HR staffing, recruitment, workforce, and technology solutions for modern businesses.",

  keywords: [
    "ABM Tech Solutions",
    "HR Staffing",
    "Recruitment",
    "IT Recruitment",
    "Contract Staffing",
    "Permanent Staffing",
    "Workforce Solutions",
    "Technology Solutions",
  ],

  authors: [
    {
      name: "ABM Tech Solutions",
    },
  ],

  openGraph: {
    title: "ABM Tech Solutions",
    description:
      "Right People. Right Skills. Right Time. Staffing and technology solutions for modern businesses.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}