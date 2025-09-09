"use client";

import Navbar from "./Navbar";
import Footer from "./Footer";
import PageLoader from "./PageLoader";
export default function Layout({ children }) {
  return (
    <>
      <Navbar />
      <PageLoader>
        <main className="p-6">{children}</main>
      </PageLoader>
      <Footer />
    </>
  );
}



