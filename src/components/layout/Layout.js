"use client";

import Navbar from "./Navbar";
import Footer from "./Footer";
import PageLoader from "./PageLoader";
import { Roboto } from "next/font/google";

// ✅ Load Roboto font with multiple weights
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700","900"], // normal, medium, bold
});

export default function Layout({ children }) {
  return (
    // 🔥 Apply Roboto to everything inside Layout
    <div className={roboto.className}>
      <Navbar />
      <PageLoader>
        <main className="p-6">{children}</main>
      </PageLoader>
      <Footer />
    </div>
  );
}
