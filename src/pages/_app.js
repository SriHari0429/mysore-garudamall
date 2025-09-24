// src/pages/_app.js
import "@/styles/globals.css";
import Layout from "@/components/layout/Layout";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { useEffect } from "react";
import { useRouter } from "next/router";
import { ImageProvider } from "@/context/ImageContext";  


export default function MyApp({ Component, pageProps }) {
  const router = useRouter();

  // 🔥 Scroll to top whenever route changes
  useEffect(() => {
    const handleRouteChange = () => {
      window.scrollTo(0, 0);
    };

    router.events.on("routeChangeComplete", handleRouteChange);
    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router.events]);

  return (
    
      <ImageProvider>   {/* 👈 wrap provider */}
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </ImageProvider>
  );
}
