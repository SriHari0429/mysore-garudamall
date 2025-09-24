import { Box, Typography, Card, CardMedia, Button } from "@mui/material";
import { useState, useEffect, useRef } from "react";

// Utility: normalize names for URL matching
export const normalizeName = (name) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");

export default function StoreContent({ store }) {
  if (!store)
    return (
      <Typography variant="h4" sx={{ p: 5 }}>
        ⚠️ Store not found
      </Typography>
    );

  // Sample offers
  const storeOffers = {
    map: "/shop/mall-map.jpg",
    name: "Zara",
    floor: "Level 2",
    parking: "Near South Wing Parking",
    offers: [
      { type: "image", src: "/shop/offers/offer1.jpg", name: "Offer 1" },
      { type: "image", src: "/shop/offers/offer2.jpg", name: "Offer 2" },
      { type: "image", src: "/shop/offers/offer3.jpg", name: "Offer 3" },
      { type: "video", src: "/shop/offers/offer4.mp4", name: "Video Offer" },
      { type: "image", src: "/shop/offers/offer5.jpg", name: "Offer 5" },
    ],
  };

  // -------------------- OFFER CAROUSEL --------------------
  const [currentIndex, setCurrentIndex] = useState(0);
  const videoRef = useRef(null);

  const currentOffer = storeOffers.offers[currentIndex];

  // Cycle images every 3 seconds
  useEffect(() => {
    if (currentOffer.type === "image") {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % storeOffers.offers.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [currentOffer, storeOffers.offers.length]);

  // Move to next offer after video ends
  const handleVideoEnded = () => {
    setCurrentIndex((prev) => (prev + 1) % storeOffers.offers.length);
  };

  // -------------------- JSX --------------------
  return (
    <Box>
      {/* ===== Hero / Landing Section ===== */}
      <Box
        id="top"
        sx={{
          position: "relative",
          height: "100vh",
          backgroundImage: `url(${store.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "flex-end",
          color: "white",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            bgcolor: "rgba(0,0,0,0.4)",
          }}
        />

        {/* Hero Content */}
        <Box
          sx={{
            position: "relative",
            p: { xs: 3, md: 8 },
            width: "100%",
            textAlign: "center",
          }}
        >
          <Typography
            variant="h1"
            fontWeight="bold"
            sx={{
              fontSize: { xs: 36, md: 72 },
              mb: 2,
              borderBottom: "2px solid white",
              display: "inline-block",
              pb: 1,
            }}
          >
            {store.title}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              mt: 2,
              fontSize: { xs: 16, md: 20 },
              lineHeight: 1.8,
              maxWidth: "100%",
              mx: "auto",
            }}
          >
            {store.subtitle}
          </Typography>

          {/* CTA Section */}
          <Box
            sx={{
              mt: 4,
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 6,
              alignItems: "center",
            }}
          >
            <Button
              variant="outlined"
              sx={{
                borderColor: "white",
                color: "white",
                px: 3,
                py: 1,
                "&:hover": { bgcolor: "white", color: "black" },
              }}
            >
              {store.buttonText || "Learn More"}
            </Button>

            <Box sx={{ display: "flex", gap: 8, alignItems: "center" }}>
              <Box>
                <Typography sx={{ fontWeight: "bold" }}>OPEN TODAY</Typography>
                <Typography>{store.timings}</Typography>
              </Box>
              <Box>
                <Typography sx={{ fontWeight: "bold" }}>PLAN YOUR VISIT</Typography>
                <Typography>{store.floor}</Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* ===== Store Offers Section ===== */}
      <Box sx={{ width: "100%", height: "80vh", mt: 6, px: { xs: 0, md: 0 } }}>
  <Box sx={{ textAlign: "center", mb: 4 }}>
  {/* Desktop View */}
  <Box
    sx={{
      display: { xs: "none", md: "flex" },
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
    }}
  >
    {/* Left line */}
    <Box
      sx={{
        flexGrow: 1,
        height: "2px",
        bgcolor: "black",
        maxWidth: "450px",
        mx: 2,
      }}
    />
    {/* Text */}
    <Typography variant="h4" fontWeight="bold" sx={{ whiteSpace: "nowrap" }}>
      Store Location & Offers
    </Typography>
    {/* Right line */}
    <Box
      sx={{
        flexGrow: 1,
        height: "2px",
        bgcolor: "black",
        maxWidth: "450px",
        mx: 2,
      }}
    />
  </Box>

  {/* Mobile View */}
  <Box sx={{ display: { xs: "block", md: "none" } }}>
    {/* First line */}
    <Typography variant="h5" fontWeight="bold" sx={{ mb: 1 }}>
      Store Location &
    </Typography>

    {/* Second line with left/right lines */}
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Left line */}
      <Box sx={{ flexGrow: 1, height: "2px", bgcolor: "black", maxWidth: "80px", mx: 1 }} />

      <Typography variant="h5" fontWeight="bold" sx={{ whiteSpace: "nowrap", mx: 1 }}>
        Offers
      </Typography>

      {/* Right line */}
      <Box sx={{ flexGrow: 1, height: "2px", bgcolor: "black", maxWidth: "80px", mx: 1 }} />
    </Box>
  </Box>
</Box>


  <Box
    sx={{
      display: "flex",
      gap: 3,
      height: "calc(82vh - 70px)",
      flexDirection: { xs: "column", md: "row" },
      alignItems: "center",
      justifyContent: "center",
      px: { xs: 1, md: 2 }, // extra padding inside container
    }}
  >
    {/* Left: Map */}
    <Card
      sx={{
    flex: "0 0 auto",
    width: { xs: "100%", md: 900 }, // ✅ narrower map card on desktop
    height: { xs: 300, md: 540 },   // keep consistent height
    boxShadow: 3,
    display:{xs:"none", md:"block"},
    borderRadius: 0,
    overflow: "hidden",
    position: "relative",
  }}
>
  <CardMedia
    component="img"
    image={storeOffers.map}
    alt={`${storeOffers.name} Map`}
    sx={{
      width: "100%",
      height: "100%",
      objectFit: "cover",
    }}
  />

      {/* Store Info Overlay */}
<Box
  sx={{
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "100%",
    bgcolor: "black",
    color: "white",
    py: 2,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: 6, // spacing between each piece of info
    fontSize: { xs: 14, md: 16 }, // adjust text size
    fontWeight: "bold",
  }}
>
  <Typography>
    {storeOffers.name}
  </Typography>
  <Typography>
    Level: {storeOffers.floor}
  </Typography>
  <Typography>
    Parking: {storeOffers.parking}
  </Typography>
</Box>

    </Card>

    {/* Right: Offer Carousel */}
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flex: "0 0 auto",
      }}
    >
      <Card
        sx={{
          flex: "0 0 auto",
          width: { xs: "100%", md: "300px" },
          aspectRatio: "9 / 16",
          boxShadow: 3,
          borderRadius: 0,
          overflow: "hidden",
          position: "relative",
          transition: "all 0.5s ease",
        }}
      >
        {currentOffer.type === "image" ? (
          <CardMedia
            component="img"
            image={currentOffer.src}
            alt={currentOffer.name}
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        ) : (
          <CardMedia
            component="video"
            ref={videoRef}
            src={currentOffer.src}
            autoPlay
            muted
            controls={false}
            onEnded={() =>
              setCurrentIndex((prev) => (prev + 1) % storeOffers.offers.length)
            }
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        )}
      </Card>
    </Box>
  </Box>
</Box>


      {/* ===== Contact / Appointment Section ===== */}
      <Box
        sx={{
          mt: { xs: 20, md: 10 },
          px: { xs: 2, md: 15 },
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
          gap: 6,
        }}
      >
        {/* Left: Contact Info / Appointment */}
        <Box sx={{ flex: 1, textAlign: { xs: "center", md: "left" } }}>
  <Typography variant="overline" sx={{ letterSpacing: 2, mb: 1 }}>
    {store.name.toUpperCase()}
  </Typography>
  <Typography variant="h4" fontWeight="bold" gutterBottom>
    Book an Appointment
  </Typography>
  <Typography variant="body1" sx={{ mb: 3 }}>
    Schedule a visit to {store.name}. Our team will provide you with the
    best service and guidance.
  </Typography>

  {/* ===== Mobile Only: Call Now Button ===== */}
  <Button
    variant="outlined"
    href={`tel:+91-98765-43210`}
    sx={{
      borderColor: "black",
      color: "black",
      px: 4,
      py: 1.5,
      fontWeight: "bold",
      display: { xs: "inline-flex", md: "none" }, // Only show on mobile
      "&:hover": {
        backgroundColor: "black",
        color: "white",
      },
    }}
  >
    Call Now
  </Button>

  {/* ===== Desktop: Number + Button Side by Side ===== */}
  <Box
    sx={{
      display: { xs: "none", md: "flex" }, // Only show on md+
      alignItems: "center",
      gap: 2,
    }}
  >
    <Typography variant="body1" fontWeight="bold">
      +91-98765-43210
    </Typography>
    <Button
      variant="outlined"
      href={`tel:+91-98765-43210`}
      sx={{
        borderColor: "black",
        color: "black",
        px: 4,
        py: 1.5,
        fontWeight: "bold",
        "&:hover": {
          backgroundColor: "lightgray",
          color: "white",
        },
      }}
    >
      Call Now
    </Button>
  </Box>

  <Box sx={{ mt: 2 }}>
    <Typography variant="body2">
      Floor: {store.floor} <br />
      Email: info@{store.name.toLowerCase()}.com
    </Typography>
  </Box>
</Box>


        {/* Right: Store Image */}
        <Box sx={{ flex: 1, textAlign: "center" }}>
          <Box
            component="img"
            src={store.image}
            alt={store.name}
            sx={{
              width: "100%",
              maxWidth: 500,
              borderRadius: 0,
              boxShadow: 3,
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}
