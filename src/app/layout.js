"use client";

import "./globals.css";
import TopBar from "./component/TopBar";
import { usePathname } from "next/navigation";
import Auth from "@/component/Auth";
import { useEffect, useState } from "react";

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // ✅ Check if user is logged in (sessionStorage)
    const username = sessionStorage.getItem("username");
    const password = sessionStorage.getItem("user_password");
    if (username && password) {
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
    }
  }, [pathname]);

  const showTopBar = pathname !== "/" && isLoggedIn; // show topbar only if logged in

  return (
    <html lang="en">
      <body>
        {/* ✅ If not logged in, show Auth only */}
        {!isLoggedIn ? (
          <Auth />
        ) : (
          <>
            {showTopBar && <TopBar />}
            {children}
          </>
        )}
      </body>
    </html>
  );
}
