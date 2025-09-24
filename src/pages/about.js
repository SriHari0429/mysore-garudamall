"use client";
import React from "react";
import { Box, Typography, Grid, Card, CardContent, Avatar } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import StorefrontIcon from "@mui/icons-material/Storefront";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import MovieIcon from "@mui/icons-material/Movie";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";

export default function AboutUs() {
  return (
    <Box sx={{ width: "100%", bgcolor: "#fafafa" }}>
      {/* ===== Hero Section ===== */}
      <Box
        sx={{
          position: "relative",
          height: { xs: "60vh", md: "75vh" },
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundImage: "url('https://preview.redd.it/ecgdvfjo9qm31.jpg?width=1080&crop=smart&auto=webp&s=ee4931a5fb7f9113d08628177dea60d4423894eb')", // replace with real image path
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            bgcolor: "rgba(0,0,0,0.4)",
          }}
        />
        <Typography
          variant="h2"
          sx={{
            position: "relative",
            color: "#fff",
            fontWeight: 500,
            fontSize: { xs: "4.2rem", md: "8rem" },
            textAlign: "center",
            fontFamily: "'Dupincel Large Book', sans-serif",
          }}
        >
          ABOUT
        </Typography>
      </Box>

      {/* ===== About Section ===== */}
      <Box sx={{ py: 8, px: { xs: 2, md: 8 }, textAlign: "center" }}>
        {/* ===== Section Title Responsive ===== */}
<Box
  sx={{
    textAlign: "center",
    mb: 4,
  }}
>
  {/* Mobile: Split into 2 lines */}
  <Typography
    variant="h3"
    fontWeight={700}
    sx={{
      display: { xs: "block", md: "none" },
      fontSize: "2.8rem",
    }}
  >
    Welcome to
  </Typography>

  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    {/* Left Line */}
    <Box
      sx={{
        flex: 1,
        height: "2px",
        backgroundColor: "#000",
        maxWidth: { xs: "60px", md: "150px" },
        mx: { xs: 1.5, md: 3 },
      }}
    />

    {/* Text */}
    <Typography
      variant="h3"
      fontWeight={700}
      sx={{
        fontSize: { xs: "1.8rem", md: "2.5rem" },
        whiteSpace: "nowrap",
      }}
    >
      {/* Mobile: only show "Garuda Mall", Desktop: full text */}
      <Box sx={{ display: { xs: "block", md: "none" } }}>Garuda Mall</Box>
      <Box sx={{ display: { xs: "none", md: "block" } }}>
        Welcome to Garuda Mall
      </Box>
    </Typography>

    {/* Right Line */}
    <Box
      sx={{
        flex: 1,
        height: "2px",
        backgroundColor: "#000",
        maxWidth: { xs: "60px", md: "150px" },
        mx: { xs: 1.5, md: 3 },
      }}
    />
  </Box>
</Box>

        <Typography
          sx={{
            fontSize: { xs: "1rem", md: "1.15rem" },
            lineHeight: 1.8,
            color: "text.secondary",
            maxWidth: "900px",
            mx: "auto",
          }}
        >
          Located in the heart of Bangalore, Garuda Mall is one of India’s most
          premier shopping destinations. Home to over 200 global and Indian
          brands, fine dining restaurants, multiplex cinemas, and entertainment
          zones, Garuda Mall offers a world-class experience for every visitor.
          With its modern architecture and curated mix of luxury, lifestyle, and
          entertainment, we are more than a mall — we are the ultimate shopping
          experience.
        </Typography>
      </Box>

      {/* ===== Highlights Section ===== */}
      <Box sx={{ py: 6, px: { xs: 2, md: 8 }, bgcolor: "#fff" }}>
  <Grid
    container
    spacing={4}
    justifyContent="center"
    alignItems="stretch" // ✅ ensures equal card height
  >
    {[
      {
        icon: <StorefrontIcon fontSize="large" color="primary" />,
        title: "200+ Stores",
        desc: "From luxury fashion to everyday essentials.",
      },
      {
        icon: <RestaurantIcon fontSize="large" color="primary" />,
        title: "Fine Dining",
        desc: "Global cuisines, cafes, and food courts.",
      },
      {
        icon: <MovieIcon fontSize="large" color="primary" />,
        title: "Multiplex Cinema",
        desc: "Catch the latest blockbusters in style.",
      },
      {
        icon: <DirectionsCarIcon fontSize="large" color="primary" />,
        title: "Ample Parking",
        desc: "Safe and secure multi-level parking.",
      },
    ].map((item, idx) => (
      <Grid
        item
        xs={12}   // full width on mobile
        sm={6}    // 2 per row on tablets
        md={3}    // 4 per row on desktop
        key={idx}
        display="flex"
      >
        <Card
          elevation={3}
          sx={{
            p: 3,
            textAlign: "center",
            borderRadius: "16px",
            flex: 1, // ✅ make all cards equal height
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <Avatar
            sx={{
              bgcolor: "primary.light",
              width: 64,
              height: 64,
              mx: "auto",
              mb: 2,
            }}
          >
            {item.icon}
          </Avatar>
          <Typography variant="h6" fontWeight={600} gutterBottom>
            {item.title}
          </Typography>
          <Typography color="text.secondary">{item.desc}</Typography>
        </Card>
      </Grid>
    ))}
  </Grid>
</Box>


      {/* ===== Vision & Mission ===== */}
      <Box sx={{ py: 8, px: { xs: 2, md: 8 }, textAlign: "center" }}>
        <Box
  sx={{
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    mb: 4,
    flexWrap: { xs: "wrap", md: "nowrap" },
    textAlign: "center",
  }}
>
  {/* Left line (desktop only) */}
  <Box
    sx={{
      flex: 1,
      display: { xs: "none", md: "block" },
      height: "2px",
      bgcolor: "black",
      maxWidth: "120px", // ⬅️ reduced line size
      mr: 2,
    }}
  />

  {/* Desktop heading */}
  <Typography
    variant="h3"
    fontWeight={700}
    gutterBottom
    sx={{ display: { xs: "none", md: "block" } }}
  >
    Our Vision & Mission
  </Typography>

  {/* Mobile heading (split) */}
  <Box sx={{ display: { xs: "block", md: "none" }, width: "100%" }}>
    <Typography variant="h4" fontWeight={700} fontSize={"3.2rem"}>
      OUR VISION
    </Typography>

    {/* Mission with lines */}
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        mt: 1,
      }}
    >
      <Box
        sx={{
          flex: 1,
          height: "2px",
          bgcolor: "black",
          maxWidth: "60px", // ⬅️ shorter line for mobile
          mr: 1,
        }}
      />
      <Typography variant="h4" fontWeight={700}>
        MISSION
      </Typography>
      <Box
        sx={{
          flex: 1,
          height: "2px",
          bgcolor: "black",
          maxWidth: "60px", // ⬅️ shorter line for mobile
          ml: 1,
        }}
      />
    </Box>
  </Box>

  {/* Right line (desktop only) */}
  <Box
    sx={{
      flex: 1,
      display: { xs: "none", md: "block" },
      height: "2px",
      bgcolor: "black",
      maxWidth: "120px", // ⬅️ reduced line size
      ml: 2,
    }}
  />
</Box>

        <Typography
          sx={{
            fontSize: { xs: "1rem", md: "1.15rem" },
            lineHeight: 1.8,
            color: "text.secondary",
            maxWidth: "850px",
            mx: "auto",
            mb: 4,
          }}
        >
          At Garuda Mall, our vision is to be the ultimate destination for
          shopping, dining, and entertainment in Bangalore. We strive to bring
          together world-class brands, unforgettable experiences, and a vibrant
          atmosphere for our visitors. Our mission is to continually innovate
          and elevate the mall experience while fostering community engagement
          and sustainability.
        </Typography>
      </Box>

      {/* ===== Location Section ===== */}
      <Box sx={{ py: 6, px: { xs: 2, md: 8 }, bgcolor: "#f7f7f7", textAlign: "center" }}>
        <LocationOnIcon color="primary" sx={{ fontSize: 50, mb: 1 }} />
        <Typography variant="h5" fontWeight={700} gutterBottom>
          Visit Us
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: "600px", mx: "auto" }}>
          Garuda Mall, Magrath Road, Ashok Nagar, Bangalore, Karnataka – 560025
        </Typography>
      </Box>
    </Box>
  );
}
