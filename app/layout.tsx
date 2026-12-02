import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/sidebar/Header";
import { Home, Trash } from "lucide-react";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Discordダッシュボード",
  description: "Discordでログインすることで設定が可能です。",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  var sidebaritems = [
    {
      name: "ホーム",
      icon: <Home />,
      link: "/"
    }
  ]

  if (session) {
    sidebaritems.push({
      name: "PurgeMe",
      icon: <Trash />,
      link: "/dashboard/purge-me"
    })
  }

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <Header items={sidebaritems} />
      
      <body className="min-h-full flex flex-col">
        <div className="mt-20 p-5 ml-3 md:mr-64">
          {children}
        </div>
      </body>
    </html>
  );
}
