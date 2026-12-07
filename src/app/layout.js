
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

export const metadata = {
  metadataBase: new URL("https://YOUR-PORTFOLIO-URL.vercel.app"),

  title: {
    default: "Reuben Alwyn | Developer",
    template: "%s | Reuben Alwyn",
  },

  description:
    "Reuben Alwyn is a computer engineering student and developer building interactive digital experiences, creative web projects and games.",

  keywords: [
    "Reuben Alwyn",
    "Developer",
    "Computer Engineering",
    "Web Development",
    "React",
    "Next.js",
    "Creative Development",
    "Game Development",
  ],

  authors: [{ name: "Reuben Alwyn" }],

  openGraph: {
    title: "Reuben Alwyn | Developer",
    description:
      "Exploring code, design and interactive digital experiences.",
    url: "https://YOUR-PORTFOLIO-URL.vercel.app",
    siteName: "Reuben Alwyn",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Reuben Alwyn | Developer Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Reuben Alwyn | Developer",
    description:
      "Exploring code, design and interactive digital experiences.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}
        <Analytics />
      </body>
    </html>
  );
}
 