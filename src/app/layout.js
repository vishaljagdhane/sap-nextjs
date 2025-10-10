// app/layout.js
"use client"; // ✅ important, because we use hooks

import "./globals.css";
import TopBar from "./component/TopBar";
import { usePathname } from "next/navigation";

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const showTopBar = pathname !== "/"; // show TopBar on all pages except home

  return (
    <html lang="en">
      <body>
        {showTopBar && <TopBar />}
        {children}
      </body>
    </html>
  );
}
