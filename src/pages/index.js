import { Box, Typography, Button, Grid, IconButton } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";

export default function HomePage() {
  return (
    <Box sx={{ width: "100%", overflowX: "hidden" }}>
      {/* Hero Section with Video */}
      <Box
  sx={{
    position: "relative",
    height: { xs: "80vh", md: "100vh" }, // smaller height on mobile
    width: "100%",
    overflow: "hidden",
  }}
>
  {/* Background Video */}
  <video
    autoPlay
    loop
    muted
    playsInline
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      zIndex: -1,
    }}
  >
    <source src="/demo-video.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>

  {/* Dark Overlay */}
  <Box
    sx={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundColor: "rgba(0,0,0,0.5)",
    }}
  />

  {/* Hero Content */}
  <Box
    sx={{
      position: "relative",
      zIndex: 1,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "100%",
      textAlign: "center",
      color: "white",
      px: 2,
    }}
  >
    {/* Main Heading */}
<Typography
  variant="h1"
  component="h1"
  gutterBottom
  sx={{
    fontFamily: "'Nunito', sans-serif", // ✅ Nunito for main heading
    fontWeight: "bold",
    fontSize: { xs: "3.5rem", sm: "3.5rem", md: "6rem" }, // max 6rem (~96px)
    lineHeight: { xs: 1.2, md: 1.3 },
  }}
>
  Everything You Need!
</Typography>

{/* Subheading */}
<Typography
  variant="h5"
  gutterBottom
  sx={{
    fontFamily: "'Domine', serif", // ✅ Different font for subheading if you want
    fontWeight: 400,
    fontSize: { xs: "1rem", sm: "1.25rem", md: "1.9rem" }, // smaller than heading
    mb: { xs: 3, md: 4 },
  }}
>
  Unparalleled experiences just <br/>  minutes from Garuda.
</Typography>


    {/* CTA Button */}
    <Button
      variant="outlined"
      sx={{
        color: "white",
        borderColor: "white",
        mt: { xs: 3, md: 6 },
        px: { xs: 3, md: 5 },
        py: { xs: 1, md: 1.5 },
        fontSize: { xs: "0.9rem", md: "1rem" },
        fontWeight: "bold",
        "&:hover": {
          backgroundColor: "white",
          color: "black",
        },
      }}
    >
      Know More
    </Button>
  </Box>
</Box>


      {/* Second Section - Shopping Experience */}
      {/* Second Section - Shopping Experience */}
<Box
  sx={{
    py: { xs: 8, md: 12 },
    px: { xs: 2, md: 10 },
    backgroundColor: "background.default",
  }}
>
  <Box
    sx={{
      display: "flex",
      flexDirection: { xs: "column", md: "row" }, // column on mobile, row on desktop
      alignItems: "center",
      gap: 6,
      maxWidth: "1200px",
      mx: "auto",
    }}
  >
    {/* Left: Image */}
    <Box
      component="img"
      src="/mall-image.jpg"
      alt="Garuda Mall"
      sx={{
        flex: 1,
        width: "100%",
        height: { xs: "250px", md: "420px" },
        borderRadius: 3,
        objectFit: "cover",
        boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
      }}
    />

    {/* Right: Content */}
    <Box sx={{ flex: 1 }}>
      <Typography
        variant="h3"
        component="h2"
        sx={{
          fontWeight: 700,
          mb: 3,
          lineHeight: 1.2,
        }}
      >
        THE ULTIMATE SHOPPING EXPERIENCE
      </Typography>
      <Typography
        variant="body1"
        sx={{
          mb: 4,
          color: "text.secondary",
          fontSize: "1.1rem",
          lineHeight: 1.7,
        }}
      >
        Visit Garuda Mall, Bangalore’s top shopping destination. Garuda Mall
        is home to 200 retailers, including luxury boutiques, trend-setting
        brands, restaurants, and movie theatres. Filled with museum-quality
        artworks and extraordinary landscaping, Garuda Mall offers a shopping
        experience unlike any other.
      </Typography>
      <Button
        variant="contained"
        endIcon={<ArrowForwardIcon />}
        sx={{
          px: 3,
          py: 1.2,
          borderRadius: 2,
          fontWeight: "bold",
          textTransform: "none",
          backgroundColor: "black",
          "&:hover": {
            backgroundColor: "#333",
          },
        }}
      >
        Learn More
      </Button>
    </Box>
  </Box>
</Box>


      {/* Third Section - Brands */}
<Box sx={{ py: 10, px: { xs: 2, md: 30 }, backgroundColor: "#f9f9f9" }}>
  <Grid container spacing={10}>
    {[
      {
        name: "KFC",
        desc: "Good Taste.",
        cta: "Book Your Table.",
      },
      {
        name: "Trends",
        desc: "Trendy styles that bring runway fashion to your wardrobe.",
        cta: "READ MORE",
      },
      {
        name: "RCB CAFETERIA",
        desc: "A Perfect blend of great coffee, delicious bites, and vibrant cricket-themed ambiance for every fan!",
        cta: "LETS EXPLORE",
      },
    ].map((brand, i) => (
      <Grid item xs={12} md={4} key={brand.name}>
        <Box
          sx={{
            position: "relative",
            overflow: "hidden",
            borderRadius: 3,
            boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
          }}
        >
          {/* Image */}
          <img
            src={`/brand${i + 1}.jpg`}
            alt={brand.name}
            style={{
              width: "100%",
              height: "600px",
              objectFit: "cover",
            }}
          />

          {/* Overlay Content */}
          <Box
            sx={{
              position: "absolute",
              bottom: 0,
              left: 0,
              width: "100%",
              color: "white",
              p: 3,
              background: "linear-gradient(180deg, transparent, rgba(0,0,0,0.8))",
            }}
          >
            <Typography
              variant="h5"
              sx={{ fontWeight: "bold", mb: 1, letterSpacing: 1 }}
            >
              {brand.name}
            </Typography>
            <Typography
              variant="body2"
              sx={{ mb: 2, lineHeight: 1.5, opacity: 0.9 }}
            >
              {brand.desc}
            </Typography>
            <Typography
              variant="button"
              sx={{
                fontWeight: "bold",
                textTransform: "uppercase",
                cursor: "pointer",
              }}
            >
              {brand.cta} &nbsp; ›
            </Typography>
          </Box>
        </Box>
      </Grid>
    ))}
  </Grid>

  {/* Social Media Icons */}
  <Box
    sx={{
      mt: 6,
      display: "flex",
      justifyContent: "center",
      gap: 4,
    }}
  >
    <IconButton href="#" sx={{ color: "#3b5998" }}>
      <FacebookIcon fontSize="large" />
    </IconButton>
    <IconButton href="#" sx={{ color: "#1DA1F2" }}>
      <TwitterIcon fontSize="large" />
    </IconButton>
    <IconButton href="#" sx={{ color: "#E4405F" }}>
      <InstagramIcon fontSize="large" />
    </IconButton>
  </Box>
</Box>

    </Box>
  );
}
