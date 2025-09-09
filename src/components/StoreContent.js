import { Box, Typography, Card, CardMedia, Button } from "@mui/material";

// Example store data (replace with API if needed)
const stores = [
  {
    id: 1,
    name: "Zara",
    category: "Fashion",
    floor: "1st Floor",
    image: "/shop/zara1.jpg",
    title: "STYLE FOR EVERY SEASON",
    subtitle: "Discover the latest trends and timeless essentials with Zara.",
    buttonText: "Shop Now",
    timings: "10 AM - 10 PM",
    parking: "P2, Fashion Parking",
    offers: ["/offers/zara-offer1.jpg", "/offers/zara-offer2.jpg"],
  },
  {
    id: 2,
    name: "H&M",
    category: "Fashion",
    floor: "2nd Floor",
    image: "/shop/h&m1.jpg",
    title: "FASHION THAT FITS YOUR LIFE",
    subtitle: "From casual wear to party outfits, find your perfect style at H&M.",
    buttonText: "Explore Collection",
    timings: "10 AM - 11 PM",
    parking: "P5, Lifestyle Parking",
    offers: ["/offers/hm-offer1.jpg", "/offers/hm-offer2.jpg"],
  },
  {
    id: 3,
    name: "Apple Store",
    category: "Electronics",
    floor: "Ground Floor",
    image: "/shop/apple1.jpg",
    title: "INNOVATION AT YOUR FINGERTIPS",
    subtitle: "Experience the latest Apple products and unmatched service.",
    buttonText: "Visit Store",
    timings: "10 AM - 9 PM",
    parking: "P1, Tech Parking",
    offers: ["/offers/apple-offer1.jpg", "/offers/apple-offer2.jpg"],
  },
];

export default function StoreContent({ storeName }) {
  const store = stores.find(
    (s) => s.name.toLowerCase() === storeName.toLowerCase()
  );

  if (!store)
    return (
      <Typography variant="h4" sx={{ p: 5 }}>
        ⚠️ Store not found
      </Typography>
    );

  return (
    <Box>
      {/* ===== Hero / Landing Section ===== */}
      <Box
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
            variant="overline"
            sx={{ fontSize: { xs: 14, md: 18 }, letterSpacing: 2 }}
          >
            
          </Typography>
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
      <Box sx={{ width: "100%", height: "80vh", mt: 6 }}>
        <Typography
          variant="h4"
          fontWeight="bold"
          gutterBottom
          textAlign="center"
          sx={{ mb: 4 }}
        >
          Store Location & Offers
        </Typography>

        <Box
          sx={{
            display: "flex",
            gap: 3,
            height: "calc(80vh - 70px)",
            flexDirection: { xs: "column", md: "row" },
          }}
        >
          {/* Left Large Map/Image */}
          <Card sx={{ flex: "0 0 65%", boxShadow: 3 }}>
            <CardMedia
              component="img"
              image="/path/to/store-map.jpg"
              alt="Store Map"
              sx={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 1 }}
            />
            <Box sx={{ p: 2 }}>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>Location:</strong> {store.name}
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>Level:</strong> {store.floor}
              </Typography>
              <Typography variant="body1">
                <strong>Parking:</strong> {store.parking}
              </Typography>
            </Box>
          </Card>

          {/* Right Offer Image */}
          <Card sx={{ flex: "0 0 35%", boxShadow: 3 }}>
            <CardMedia
              component="img"
              image={store.offers[0]}
              alt="Offer"
              sx={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 1 }}
            />
          </Card>
        </Box>
      </Box>
{/* ===== Contact / Appointment Section ===== */}
<Box
  sx={{
    mt: 6,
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
      Schedule a visit to {store.name}. Our team will provide you with the best service and guidance.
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
          backgroundColor: "black",
          color: "white",
        },
      }}
    >
      Call Now
    </Button>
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
      src={store.image} // or a dedicated contact image
      alt={store.name}
      sx={{
        width: "100%",
        maxWidth: 500,
        borderRadius: 2,
        boxShadow: 3,
      }}
    />
  </Box>
</Box>

    </Box>
  );
}
