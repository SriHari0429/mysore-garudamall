"use client";

import { Box, Typography, Button, Grid, IconButton,Card,CardContent,CardMedia,Modal,TextField   } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useState } from "react";
import { useImages } from "../context/ImageContext";
import { useSwipeable } from "react-swipeable";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Navbar from "@/components/layout/Navbar";
import SearchIcon from '@mui/icons-material/Search';
import { useRouter } from "next/navigation";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import InfoIcon from "@mui/icons-material/Info";
import AccessibleIcon from "@mui/icons-material/Accessible";
import WifiIcon from "@mui/icons-material/Wifi";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import ChildCareIcon from "@mui/icons-material/ChildCare";
import StrollerIcon from "@mui/icons-material/Stroller";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import LuggageIcon from "@mui/icons-material/Luggage";


  const stores = [
  { id: 1, name: "Zara", category: "Fashion", floor: "1st Floor", type: "shops" },
  { id: 2, name: "PVR Cinema", category: "Entertainment", floor: "3rd Floor", type: "booking" },
  { id: 3, name: "KFC", category: "Food", floor: "2nd Floor", type: "dining" },
  { id: 4, name: "H&M", category: "Fashion", floor: "2nd Floor", type: "shops" },
];

const whatsNew = [
  { type: "video", src: "/whatsnew/banner1.mp4" },
  { type: "video", src: "/whatsnew/banner2.mp4" },
  { type: "image", src: "/whatsnew/banner3.jpg" },
  { type: "video", src: "/whatsnew/banner4.mp4" },
  { type: "video", src: "/whatsnew/banner5.mp4" },
];


const brandslogo = [
  { name: "Brand1", src: "/Logo/zara-logo.png" },
  { name: "Brand2", src: "/Logo/h&m-logo.png" },
  { name: "Brand3", src: "/Logo/adidas-logo.png" },
  { name: "Brand4", src: "/Logo/bata-logo.png" },
  { name: "Brand5", src: "/Logo/bowling-logo.png" },
  { name: "Brand6", src: "/Logo/coffeday-logo.png" },
  { name: "Brand7", src: "/Logo/croma-logo.png" },
  { name: "Brand8", src: "/Logo/dominos-logo.png" },
  { name: "Brand9", src: "/Logo/guerlain-logo.png" },
  { name: "Brand10", src: "/Logo/jordan-logo.png" },
  { name: "Brand11", src: "/Logo/kfc-logo.png" },
  { name: "Brand12", src: "/Logo/levis-logo.png" },
  { name: "Brand13", src: "/Logo/mango-logo.png" },
  { name: "Brand14", src: "/Logo/perfume-logo.png" },
  { name: "Brand15", src: "/Logo/pizzahut-logo.png" },
  { name: "Brand16", src: "/Logo/puma-logo.png" },
  { name: "Brand17", src: "/Logo/starbucks-logo.png" },
  { name: "Brand18", src: "/Logo/tacobell-logo.png" },
  { name: "Brand19", src: "/Logo/toms-logo.png" },
  { name: "Brand20", src: "/Logo/supreme-logo.png" },
];

export default function HomePage() {
  // ✅ get data from context
  const { heroSlides, mall, brands } = useImages();
  const [activeSlide, setActiveSlide] = useState(0);
   const [showVideoOnly, setShowVideoOnly] = useState(false);
   const router = useRouter();

     const services = [
    { icon: <InfoIcon fontSize="large" />, label: "Information Desk" },
    { icon: <AccessibleIcon fontSize="large" />, label: "Wheelchair Assistance" },
    { icon: <WifiIcon fontSize="large" />, label: "Wifi" },
    { icon: <HelpOutlineIcon fontSize="large" />, label: "Lost & Found" },
    { icon: <ChildCareIcon fontSize="large" />, label: "Baby Care Room" },
    { icon: <MedicalServicesIcon fontSize="large" />, label: "First Aid" },
    { icon: <LuggageIcon fontSize="large" />, label: "Baggage Counter" },
  ];

   const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000, // 5 seconds
    arrows: true,
    pauseOnHover: true,
    adaptiveHeight: false,
  };

  // ✅ swipe handlers
  const handlers = useSwipeable({
    onSwipedLeft: () =>
      setActiveSlide((prev) => (prev + 1) % heroSlides.length),
    onSwipedRight: () =>
      setActiveSlide((prev) =>
        prev === 0 ? heroSlides.length - 1 : prev - 1
      ),
    trackMouse: true, // also allow dragging on desktop
  });

 
  // search modal state
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const handleSearch = (value) => {
    setQuery(value);
    if (value.trim() === "") {
      setSearchResults([]);
      return;
    }

    const filtered = stores.filter((store) =>
      store.name.toLowerCase().includes(value.toLowerCase())
    );
    setSearchResults(filtered);
  };

  const handleStoreClick = (store) => {
  const formattedName = store.name.toLowerCase().replace(/\s+/g, "-");
  router.push(`/${store.type}/${formattedName}`); // ✅ now navigates correctly
  };


  return (
    <Box sx={{ width: "100%", overflowX: "hidden" }}>
      {/* Hero Section Slider */}
      <Box
      sx={{
        position: "relative",
        height: { xs: "80vh", md: "100vh" },
        width: "100%",
        overflow: "hidden",
      }}
    >
      {/* Background */}
      {heroSlides[activeSlide].type === "video" ? (
        <video
          autoPlay
          loop
          muted
          playsInline
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            top: 0,
            left: 0,
            zIndex: -1,
          }}
        >
          <source src={heroSlides[activeSlide].src} type="video/mp4" />
        </video>
      ) : (
        <Box
          component="img"
          src={heroSlides[activeSlide].src}
          alt="Hero Slide"
          sx={{
            position: "absolute",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            top: 0,
            left: 0,
            zIndex: -1,
          }}
        />
      )}

      {/* Gradient Overlay */}
      <Box
        sx={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(0deg, rgba(0,0,0,0.6) 20%, rgba(0,0,0,0.2) 60%, rgba(0,0,0,0) 100%)",
        }}
      />

      {/* Navbar on top */}
      {!showVideoOnly && <Navbar onSearchClick={() => setOpen(true)} />}

      {/* Hero Overlay Content */}
     {/* Hero Overlay Content */}
{!showVideoOnly ? (
  <Box
    sx={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      zIndex: 2,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",   // vertical center
      alignItems: "center",       // horizontal center
      textAlign: "center",        // center text inside
      px: { xs: 0, md: 0 },
      color: "white",
    }}
  >
    <Box sx={{ width: { xs: "100%", md: "100%" }, maxWidth: 900 }}>
      <Typography
        sx={{
          fontWeight: 700,
          fontSize:{md: "clamp(2rem, 6.5vw, 6rem)", xs: "3.2rem"},
          lineHeight: 1.1,
          mb: 1,
        }}
      >
        Everything You Need!
      </Typography>

      {/* <Box sx={{ height: "1px", bgcolor: "rgba(255,255,255,0.35)", my: 2 }} /> */}

      <Typography
        sx={{
          fontSize: { md: "clamp(0.9rem, 2.4vw, 2rem)", xs: "1.5rem" },
          mb: 3,
          color: "rgba(255,255,255,0.9)",
        }}
      >
        Unparalleled experiences just<br/> minutes from Garuda.
      </Typography>

      {/* Actions */}
      <Box
        sx={{
          display: "flex",
          gap: 3,
          flexWrap: "wrap",
          justifyContent: "center", // center buttons too
        }}
      >
        <Button
          variant="outlined"
          onClick={() => setShowVideoOnly(true)}
          sx={{
            color: "white",
            borderColor: "white",
            px: 3,
            py: 0.8,
            "&:hover": { background: "white", color: "black" },
          }}
        >
          Watch Video
        </Button>
      </Box>
    </Box>

    <Box
  sx={{
    position: "relative",
    height: "0vh",
    width: { xs: "80%", md: "100%" },
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start", // search bar stays at top
    flexDirection: "column",
    textAlign: "center",
    backgroundImage: "url('/hero-bg.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    px: 2,
    marginLeft:{xs:-4,md:0},
    pt: 10, // spacing from top
  }}
>
  {/* ✅ Sleek Search Input */}
  <Box sx={{ width: "100%", maxWidth: 500, zIndex: 10, marginLeft: { xs: 4, md: 0 } }}>
    <TextField
  placeholder="Search stores, dining, entertainment..."
  value={query}
  onChange={(e) => handleSearch(e.target.value)}
  fullWidth
  variant="outlined"
  InputProps={{
    startAdornment: (
      <Box sx={{ color: "#5CE0E5", mr: 1 }}>
        <SearchIcon /> {/* Material-UI search icon */}
      </Box>
    ),
    sx: {
      backgroundColor: "white",
      borderRadius: "50px", // pill shape
      px: 3,
      py: 0,
      "& fieldset": {
        borderColor: "#5CE0E5", // border color
        borderWidth: "1px",
      },
      "&:hover fieldset": {
        borderColor: "#3cbec0",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#5CE0E5",
      },
      "& input::placeholder": {
        color: "rgba(0,0,0,0.6)", // darker placeholder for white bg
        opacity: 1,
      },
    },
  }}
/>

  </Box>

  {/* ✅ Dropdown - Only Store Names */}
  {query && (
    <Box
      sx={{
        mt: 2,
        bgcolor: "transparent", // no background box
        borderRadius: 0,
        width: "100%",
        maxWidth: 600,
        textAlign: "left",
        marginLeft:20,
        zIndex: 2000,
      }}
    >
      {searchResults.length > 0 ? (
        searchResults.map((store) => (
          <Box
            key={store.id}
            onClick={() => handleStoreClick(store)}
            sx={{
              py: 1,
              cursor: "pointer",
              fontSize: "1.1rem",
              fontWeight: 500,
              color: "white",
              position: "relative",
              display: "inline-block",
              transition: "all 0.3s ease",
              "&:hover .underline": {
                width: "200%",
              },
            }}
          >
            {store.name}
            {/* Underline effect */}
            <Box
              className="underline"
              sx={{
                position: "absolute",
                bottom: 0,
                left: 0,
                height: "2px",
                width: "0%",
                bgcolor: "#5CE0E5",
                transition: "width 0.3s ease",
              }}
            />
          </Box>
        ))
      ) : (
        <Typography
          variant="body1"
          sx={{ color: "rgba(255,255,255,0.7)", py: 2 }}
        >
          Oops... store not found
        </Typography>
      )}
    </Box>
  )}
</Box>
  </Box>
) :
 (
        // Fullscreen video mode
        <Box
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100vh",
            background: "black",
            zIndex: 9999,
          }}
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          >
            <source src="/landing-page.mp4" type="video/mp4" />
          </video>

          <IconButton
            onClick={() => setShowVideoOnly(false)}
            sx={{
              position: "absolute",
              top: { xs: 10, md: 20 },
              left: { xs: 10, md: 20 },
              color: "white",
              background: "rgba(0,0,0,0.4)",
              "&:hover": { background: "rgba(0,0,0,0.6)" },
            }}
          >
            <ArrowBackIcon />
          </IconButton>
        </Box>
      )}

      {/* Dots Indicator */}
      <Box
        sx={{
          position: "absolute",
          bottom: 20,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 1.5,
          zIndex: 2,
        }}
      >
        {heroSlides.map((_, i) => (
          <Box
            key={i}
            onClick={() => setActiveSlide(i)}
            sx={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: i === activeSlide ? "white" : "gray",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
          />
        ))}
      </Box>

     {/* 🔎 Search Section */}




    </Box>

      {/* Mall Section */}
      <Box
  sx={{
    py: { xs: 6, md: 8 },
    px: { xs: 4, md: 8 },
    maxWidth: "1400px",
    mx: "auto",
    display: "flex",
    flexDirection: { xs: "column", md: "row" }, // ✅ column on mobile, row on desktop
    alignItems: "center",
    gap: { xs: 3, md: 4 }, // smaller gap on mobile
  }}
>
  {/* Left: Mall Image */}
<Card
  sx={{
    flex: 1,
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
    borderRadius: 0,
    width: "108%", // ensures full width on mobile
    mt: { xs: -3.5, md: 0 }, // 🔥 move upward only on mobile
  }}
>
  <CardMedia
    component="img"
    image={mall} // from ImageContext
    alt="Garuda Mall"
    sx={{
      height: { xs: 240, md: 400 }, // slightly smaller height on mobile
      width: "100%",
      objectFit: "cover",
    }}
  />
</Card>


  {/* Right: Content */}
  <Card
    elevation={0}
    sx={{
      flex: 1,
      boxShadow: "none",
      width: "100%", // full width on mobile
    }}
  >
    <CardContent sx={{ textAlign: { xs: "center", md: "center" } }}>
  {/* Top Heading */}
  <Typography
    variant="h3"
    fontWeight={700}
    sx={{ fontSize: { xs: "1.6rem", md: "2.5rem" } }}
  >
    THE ULTIMATE SHOPPING
  </Typography>

  {/* Line + Middle Text + Line */}
  <Box
    sx={{
      display: "flex",
      alignItems: "center", // ✅ vertically centers lines & text
      justifyContent: "center",
      mt: 1.5,
      mb: 1.5,
    }}
  >
    {/* Left line */}
    <Box
      sx={{
        flex: 1,
        height: "2px",
        backgroundColor: "#000",
        maxWidth: { xs: "120px", md: "200px" },
        mx: { xs: 1.5, md: 2 },
        mt: { xs: 0, md: 0 }, // aligns with text
      }}
    />

    {/* Middle Text */}
    <Typography
      variant="h3"
      fontWeight={700}
      sx={{
        fontSize: { xs: "1.6rem", md: "2.5rem" },
        display: "flex", // ✅ ensure text aligns with lines
        alignItems: "center",
      }}
    >
      EXPERIENCE
    </Typography>

    {/* Right line */}
    <Box
      sx={{
        flex: 1,
        height: "2px",
        backgroundColor: "#000",
        maxWidth: { xs: "120px", md: "200px" },
        mx: { xs: 1.5, md: 2 },
        mt: { xs: 0, md: 0 },
      }}
    />
  </Box>

  {/* Description */}
  <Typography
    variant="body1"
    mb={3}
    sx={{
      fontSize: { xs: "0.95rem", md: "1.1rem" },
      lineHeight: 1.7,
      color: "text.secondary",
    }}
  >
    Visit Garuda Mall, Bangalore’s top shopping destination with 200+
    retailers, luxury boutiques, restaurants & movie theatres. Discover
    shopping, dining, and entertainment like never before.
  </Typography>

  {/* Button */}
  <Button
    variant="contained"
    endIcon={<ArrowForwardIcon />}
    sx={{
      background: "black",
      px: { xs: 2, md: 3 },
      py: { xs: 1, md: 1.2 },
      fontSize: { xs: "0.85rem", md: "0.95rem" },
      fontWeight: 600,
      borderRadius: "8px",
      "&:hover": { background: "#333" },
    }}
  >
    Learn More
  </Button>
</CardContent>

  </Card>
</Box>

{/* What's New Section */}
<Box sx={{ width: "100%", mt: 6, overflow: "hidden" }}>
  {/* Title */}
  <Box
  sx={{
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    mb: 3,
    width: "100%",
  }}
>
  {/* Left line (short fixed size) */}
  <Box
    sx={{
      width: { xs: "40px", md: "550px" }, // shorter on mobile, longer on desktop
      height: "2px",
      backgroundColor: "#000000ff",
      mr: 2,
    }}
  />

  {/* Text */}
  <Typography
    variant="h4"
    fontWeight="bold"
    align="center"
    sx={{ fontSize: { xs: "1.4rem", md: "2rem" } }}
  >
    WHAT'S NEW
  </Typography>

  {/* Right line (short fixed size) */}
  <Box
    sx={{
      width: { xs: "40px", md: "550px" },
      height: "2px",
      backgroundColor: "#000000ff",
      ml: 2,
    }}
  />
</Box>


  {/* Slider */}
<Box sx={{ width: "100%", height: "80vh", position: "relative", overflow: "hidden" }}>
  <Slider
    {...settings}
    dots={true}
    appendDots={(dots) => (
      <Box
        sx={{
          position: "absolute",
          bottom: 15,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          overflow: "hidden",
          "& ul": { margin: 0, padding: 0, display: "flex", gap: "8px", listStyle: "none" },
          "& ul li": {
            "& div": {
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              background: "transparent",
              opacity: 0.6,
              transition: "all 0.3s",
            },
            "&.slick-active div": {
              opacity: 1,
              transform: "scale(1.3)",
              background: "#5CE0E5",
            },
          },
        }}
      >
        {dots}
      </Box>
    )}
    customPaging={() => <div />}
  >
    {whatsNew.map((item, idx) => (
      <Box
        key={idx}
        sx={{
          width: "100%",
          height: "80vh", // match outer slider height
          overflow: "hidden",
        }}
      >
        {item.type === "image" ? (
          <img
            key={`img-${idx}`}
            src={item.src}
            alt={`slide-${idx}`}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        ) : (
          <video
            key={`video-${idx}`}
            src={item.src}
            autoPlay
            muted
            loop
            playsInline
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        )}
      </Box>
    ))}
  </Slider>
</Box>

</Box>

{/* Brands Carousel Section */}
<Box sx={{ width: "100%", py: 8, backgroundColor: "#f9f9f9" }}>
      <Box
  sx={{
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    mb: 6, // same spacing as gutterBottom
    width: "100%",
  }}
>
  {/* Left short line */}
  <Box
    sx={{
      width: { xs: "40px", md: "500px" }, // short fixed length line
      height: "3px",
      backgroundColor: "#000000ff",
      mr: 2,
    }}
  />

  {/* Title */}
  <Typography
    variant="h4"
    fontWeight="bold"
    align="center"
    sx={{ fontSize: { xs: "1.4rem", md: "2rem" } }}
  >
    Our Top Brands
  </Typography>

  {/* Right short line */}
  <Box
    sx={{
      width: { xs: "40px", md: "500px" }, // short fixed length line
      height: "3px",
      backgroundColor: "#000000ff",
      ml: 2,
    }}
  />
</Box>


      {/* Carousel Container */}
      <Box
        sx={{
          overflow: "hidden",
          width: "100%",
          position: "relative",
          "&:hover .scroll-track": { animationPlayState: "paused" },
        }}
      >
        <Box
          className="scroll-track"
          sx={{
            display: "flex",
            gap: 15,
            width: "max-content",
            animation: "scroll 60s linear infinite",
            "@keyframes scroll": {
              "0%": { transform: "translateX(0)" },
              "100%": { transform: "translateX(-50%)" }, // full loop
            },
          }}
        >
          {/* Repeat logos twice for endless effect */}
          {[...brandslogo, ...brandslogo].map((brand, idx) => (
            <Box
              key={idx}
              component="img"
              src={brand.src}
              alt={brand.name}
              sx={{
                height: 180,
                width: 180,
                flexShrink: 0,
                objectFit: "contain",
                cursor: "pointer",
                "&:hover": { transform: "scale(1.05)", transition: "0.3s" },
              }}
            />
          ))}
        </Box>
      </Box>
    </Box>

<Box sx={{ width: "100%", py: 8, backgroundColor: "#f9f9f9" }}>
  {/* Carousel Container */}
  <Box
    sx={{
      overflow: "hidden",
      width: "100%",
      position: "relative",
      "&:hover .scroll-track": { animationPlayState: "paused" },
    }}
  >
    <Box
      className="scroll-track"
      sx={{
        display: "flex",
        gap: 15,
        width: "max-content",
        animation: "scrollRight 60s linear infinite",
        "@keyframes scrollRight": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" }, // opposite direction
        },
      }}
    >
      {/* Repeat logos twice for endless effect */}
      {[...brandslogo, ...brandslogo].map((brand, idx) => (
        <Box
          key={idx}
          component="img"
          src={brand.src}
          alt={brand.name}
          sx={{
            height: 180,
            width: 180,
            flexShrink: 0,
            objectFit: "contain",
            cursor: "pointer",
            "&:hover": { transform: "scale(1.05)", transition: "0.3s" },
          }}
        />
      ))}
    </Box>
  </Box>
</Box>



{/* Services Section */}
       <Box
  sx={{
    bgcolor: "black",   // Full section black background
    color: "white",     // White text
    textAlign: "center",
    py: 4,
  }}
>
  {/* Services Heading with Line - White Background */}
  <Box
    sx={{
      bgcolor: "black",   // White only for heading block
      color: "white",
      py: 0,
    }}
  >
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        mb: 4,
      }}
    >
      <Box
        sx={{
          flex: 1,
          height: { xs: "2px", md: "3px" },
          bgcolor: "white",
          maxWidth: { xs: "80px", md: "550px" },
        }}
      />
      <Typography
        variant="h4"
        sx={{
          mx: 2,
          color: "white",
          fontWeight: "bold",
          letterSpacing: 2,
          fontSize: { xs: "1.5rem", md: "2rem" },
          
        }}
      >
        SERVICES
      </Typography>
      <Box
        sx={{
          flex: 1,
          height: { xs: "2px", md: "3px" },
          bgcolor: "white",
          maxWidth: { xs: "80px", md: "550px" },
        }}
      />
    </Box>
  </Box>

  {/* Subtitle */}
  <Typography
    variant="h4"
    sx={{ fontWeight: "bold", mb: 6, mt: 6, color: "white" }}
  >
    Your Comfort And <br /> Convenience Is Our Priority
  </Typography>

  {/* Services Grid */}
  <Grid container spacing={{ xs: 3, md: 20 }} justifyContent="center" mb={6}>
    {services.slice(0, 3).map((service, index) => (
      <Grid item xs={12} sm={4} md={4} key={index}>
        <Box sx={{ textAlign: "center" }}>
          <Box sx={{ color: "rgb(245, 131, 32)", fontSize: "2.8rem", mb: 0 }}>
            {service.icon}
          </Box>
          <Typography variant="body1" sx={{ fontWeight: 500, color: "white" }}>
            {service.label}
          </Typography>
        </Box>
      </Grid>
    ))}
  </Grid>

  <Grid container spacing={{ xs: 3, md: 30 }} justifyContent="center" sx={{ mt: 2 }}>
    {services.slice(3, 7).map((service, index) => (
      <Grid item xs={6} sm={3} md={3} key={index + 3}>
        <Box sx={{ textAlign: "center" }}>
          <Box sx={{ color: "rgb(245, 131, 32)", fontSize: "2.8rem", mb: 0 }}>
            {service.icon}
          </Box>
          <Typography variant="body1" sx={{ fontWeight: 500, color: "white" }}>
            {service.label}
          </Typography>
        </Box>
      </Grid>
    ))}
  </Grid>
</Box>



    </Box>

    
  );
}
