// context/ImageContext.js
import { createContext, useContext, useState } from "react";

const ImageContext = createContext();

export const ImageProvider = ({ children }) => {
  // Dummy API data (replace later with your API fetch)
  const [images] = useState({
    heroSlides: [
      { type: "video", src: "/landing-page.mp4" },
      { type: "image", src: "/hero-image.jpg" },
    ],
    brands: [
      { name: "KFC", desc: "Good Taste.", cta: "Book Your Table.", img: "/brand1.jpg" },
      { name: "Trends", desc: "Runway fashion in your wardrobe.", cta: "Read More", img: "/brand2.jpg" },
      { name: "RCB CAFETERIA", desc: "Coffee + Cricket vibes.", cta: "Let's Explore", img: "/brand3.jpg" },
    ],
    mall: "/mall-image.jpg",
  });

  return (
    <ImageContext.Provider value={images}>{children}</ImageContext.Provider>
  );
};

export const useImages = () => useContext(ImageContext);
