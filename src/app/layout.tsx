import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mike Wickett, curiosity sponge",
  description:
    "Mike Wickett does product at Clerk, builds things for his family, and is one third of a very good grilled cheese.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={bricolage.className}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
