// pages/visit.js

import React from "react";
import {
  Box,
  Typography,
  Button,
  Grid,
} from "@mui/material";
import RoomIcon from "@mui/icons-material/Room";


export default function Visit() {
  return (
    <Box>
      {/* ===== Hero Section ===== */}
      <Box
        sx={{
          width: "100%",
          height: { xs: "70vh", md: "100vh" },
          backgroundImage: "url(/visit.jpg)", // Change hero image
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          color: "#fff",
          position: "relative",
        }}
      >
        {/* Dark overlay for text contrast */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            bgcolor: "rgba(0,0,0,0.5)",
          }}
        />
        <Typography
          variant="h1"
          sx={{
            fontWeight: 400,
            fontSize: { xs: "3rem", md: "8rem" },
            fontFamily: "Cormorant",
            zIndex: 1,
            textTransform: "uppercase",
            letterSpacing: "6px",
          }}
        >
          VISIT US
        </Typography>
      </Box>

      <Grid item xs={12}>
  <Box
  sx={{
    width: "100%",
    height: "40vh",
    bgcolor: "#00465c",
    color: "white",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    px: { xs: 0, md: 0 },
  }}
>
  <Typography
    variant="overline"
    sx={{ letterSpacing: 2, mb: 1, fontWeight: 600 }}
  >
    GET DIRECTIONS
  </Typography>

  {/* Heading with lines */}
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      mt: 2,
      width: "100%",
    }}
  >
    {/* Left line */}
    <Box
      sx={{
        flexGrow: 1,
        height: "2px",
        bgcolor: "white", // make it visible on dark background
        maxWidth: { xs: "120px", md: "300px" },
        mx: { xs: 1.5, md: 2 },
      }}
    />

    {/* Text */}
    <Typography
      variant="h3"
      fontWeight={700}
      sx={{ fontSize: { xs: "1.6rem", md: "2.5rem" }, color: "white", whiteSpace: "nowrap" }}
    >
      TRANSPORTATION
    </Typography>

    {/* Right line */}
    <Box
      sx={{
        flexGrow: 1,
        height: "2px",
        bgcolor: "white", // make it visible on dark background
        maxWidth: { xs: "120px", md: "300px" },
        mx: { xs: 1.5, md: 2 },
      }}
    />
  </Box>

  <Typography
    variant="body1"
    sx={{ mb: 3, maxWidth: "600px", textAlign: "center" }}
  >
    Come visit Garuda Mall, minutes from MG Road. Enjoy an eclectic mix
    of thrilling entertainment, dining and retail experiences.
  </Typography>

  <Button
    variant="contained"
    sx={{
      bgcolor: "white",
      color: "#00465c",
      px: 4,
      py: 1.5,
      borderRadius: "50px",
      fontWeight: "bold",
      textTransform: "none",
      width: "fit-content",
      "&:hover": { bgcolor: "#e0e0e0" },
    }}
  >
    Learn More
  </Button>
</Box>

</Grid>
      {/* ===== Info Sections ===== */}
          

<Box
  sx={{
    display: "flex",
    flexDirection: { xs: "column", md: "row-reverse" }, // ✅ content left, image right on desktop
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    bgcolor: "#f0f4f8", // slightly different light background
    py: { xs: 6, md: 10 },
    px: { xs: 2, md: 6 },
  }}
>
  {/* Right: Image */}
  <Box
    component="img"
    src="https://i.ytimg.com/vi/KuDn-EWuZew/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAybmo9lPFyStjh2U-AdHIdzA2Begp" // 🔁 replace with your Metro image path
    alt="Namma Metro"
    sx={{
      width: { xs: "100%", md: "50%" },
      height: { xs: 260, md: 420 },
      borderRadius: "0px",
      objectFit: "cover",
      boxShadow: 4,
    }}
  />

  {/* Left: Content */}
  <Box
  sx={{
    width: { xs: "100%", md: "50%" },
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center", // center everything horizontally
    px: { md: 4 },
    textAlign: "center",   // center text inside Typography
  }}
>
  <Typography
    variant="overline"
    sx={{
      letterSpacing: 2,
      mb: 1,
      display: "block",
      color: "text.secondary",
    }}
  >
    GET DIRECTIONS
  </Typography>

  {/* Heading with lines */}
  <Box
    sx={{
      display: {xs: "none", md: "flex"}, // Hide on mobile, show on desktop
      alignItems: "center",
      justifyContent: "center",
      mb: 2,
      width: "100%",
    }}
  >
    {/* Left line */}
    <Box
      sx={{
        flexGrow: 1,
        height: "2px",
        bgcolor: "black",
        maxWidth: { xs: "120px", md: "200px" },
        mx: { xs: 1.5, md: 2 },
      }}
    />

    {/* Text */}
    <Typography
      variant="h4"
      fontWeight={700}
      sx={{ whiteSpace: "nowrap" }}
    >
      Train Connectivity
    </Typography>

    {/* Right line */}
    <Box
      sx={{
        flexGrow: 1,
        height: "2px",
        bgcolor: "black",
        maxWidth: { xs: "120px", md: "200px" },
        mx: { xs: 1.5, md: 2 },
      }}
    />
  </Box>

  <Box
  sx={{
    display: { xs: "flex", md: "none" },
    flexDirection: "column",
    alignItems: "center",
    mb: 2,
    width: "100%",
  }}
>
  {/* Top Text */}
  <Typography variant="h4" fontWeight={700} sx={{ mb: 1 }}>
    TRAIN
  </Typography>

  {/* Bottom Text with lines */}
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
    }}
  >
    <Box
      sx={{
        flexGrow: 1,
        height: "2px",
        bgcolor: "black",
        maxWidth: "80px",
        mx: 1,
      }}
    />
    <Typography variant="h4" fontWeight={700} sx={{ whiteSpace: "nowrap" }}>
      CONNECTIVITY
    </Typography>
    <Box
      sx={{
        flexGrow: 1,
        height: "2px",
        bgcolor: "black",
        maxWidth: "80px",
        mx: 1,
      }}
    />
  </Box>
</Box>

  <Typography
    variant="body1"
    sx={{
      mb: 3,
      fontSize: "1.05rem",
      lineHeight: 1.7,
      color: "text.secondary",
    }}
  >
    Mysore Railway Station is just 1.5 km away, making Garuda Mall easily 
accessible for visitors arriving by train. The short distance ensures 
quick and convenient travel from the station to the mall.
  </Typography>

  

  <Button
    variant="contained"
    sx={{
      bgcolor: "black",
      color: "white",
      borderRadius: "30px",
      px: 2.5,
      py: 1,
      fontWeight: 700,
      textTransform: "none",
      boxShadow: 3,
      width: "fit-content",
      "&:hover": { bgcolor: "#a09e9eff" },
    }}
  >
    View Metro Map
  </Button>
</Box>



</Box>



<Box
  sx={{
    display: "flex",
    flexDirection: { xs: "column", md: "row" }, // stacked on mobile, side-by-side on desktop
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    bgcolor: "#f9f9f9",
    py: { xs: 6, md: 10 },
    px: { xs: 2, md: 6 },
  }}
>
  {/* Left: Image */}
  <Box
    component="img"
    src="https://i0.wp.com/mysuruinfrahub.com/wp-content/uploads/2023/08/mysorepalace3.jpg?fit=1200%2C675&ssl=1" // 🔁 replace with Bengaluru Airport image path
    alt="Bengaluru Airport"
    sx={{
      width: { xs: "100%", md: "50%" },
      height: { xs: 260, md: 420 },
      borderRadius: "0px",
      objectFit: "cover",
      boxShadow: 4,
    }}
  />

  {/* Right: Content */}
  <Box
    sx={{
      width: { xs: "100%", md: "50%" },
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      px: { md: 4 },
      textAlign: "center",
    }}
  >
    <Typography
      variant="overline"
      sx={{
        letterSpacing: 2,
        mb: 1,
        display: "block",
        color: "text.secondary",
      }}
    >
      GET DIRECTIONS
    </Typography>

    {/* Heading with lines (Desktop) */}
    <Box
      sx={{
        display: { xs: "none", md: "flex" },
        alignItems: "center",
        justifyContent: "center",
        mb: 2,
        width: "100%",
      }}
    >
      <Box
        sx={{
          flexGrow: 1,
          height: "2px",
          bgcolor: "black",
          maxWidth: { xs: "120px", md: "200px" },
          mx: { xs: 1.5, md: 2 },
        }}
      />
      <Typography
        variant="h4"
        fontWeight={700}
        sx={{ whiteSpace: "nowrap" }}
      >
        Mysore Palace Connectivity
      </Typography>
      <Box
        sx={{
          flexGrow: 1,
          height: "2px",
          bgcolor: "black",
          maxWidth: { xs: "120px", md: "200px" },
          mx: { xs: 1.5, md: 2 },
        }}
      />
    </Box>

    {/* Mobile View */}
    <Box
      sx={{
        display: { xs: "flex", md: "none" },
        flexDirection: "column",
        alignItems: "center",
        mb: 2,
        width: "100%",
      }}
    >
      {/* Top Text */}
      <Typography variant="h4" fontWeight={700} sx={{ mb: 1 }}>
        Mysore Palace
      </Typography>

      {/* Bottom Text with lines */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <Box
          sx={{
            flexGrow: 1,
            height: "2px",
            bgcolor: "black",
            maxWidth: "80px",
            mx: 1,
          }}
        />
        <Typography variant="h4" fontWeight={700} sx={{ whiteSpace: "nowrap" }}>
          CONNECTIVITY
        </Typography>
        <Box
          sx={{
            flexGrow: 1,
            height: "2px",
            bgcolor: "black",
            maxWidth: "80px",
            mx: 1,
          }}
        />
      </Box>
    </Box>

    {/* Content */}
    <Typography
      variant="body1"
      sx={{
        mb: 3,
        fontSize: "1.05rem",
        lineHeight: 1.7,
        color: "text.secondary",
      }}
    >
      Garuda Mall is located close to the iconic Mysore Palace, just 1.7 km away. 
For those exploring the city’s heritage, the mall is also within an easy 
350-meter walk from the palace, offering seamless access to shopping, 
dining, and entertainment right after your visit.

    </Typography>

    <Button
      variant="contained"
      sx={{
        bgcolor: "black",
        color: "white",
        borderRadius: "30px",
        px: 2.5,
        py: 1,
        fontWeight: 700,
        textTransform: "none",
        boxShadow: 3,
        width: "fit-content",
        "&:hover": { bgcolor: "#a09e9eff" },
      }}
    >
      View Routes
    </Button>
  </Box>
</Box>


<Box
  sx={{
    display: { xs: "block", md: "flex" },
    flexDirection: { xs: "column", md: "row-reverse" }, // ✅ image right, content left
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    bgcolor: "#000000ff",
    py: { xs: 6, md: 10 },
    px: { xs: 2, md: 6 },
  }}
>
  {/* Right: Image */}
  <Box
    component="img"
    src="/visitus/driving.jpg" // 🔁 replace with your "Driving" image
    alt="Driving to Garuda Mall"
    sx={{
      width: { xs: "100%", md: "50%" },
      height: { xs: 260, md: 420 },
      borderRadius: "0px",
      objectFit: "cover",
      boxShadow: 4,
    }}
  />

  {/* Left: Content */}
  <Box
    sx={{
      width: { xs: "100%", md: "50%" },
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      px: { md: 4 },
      textAlign: "center",
    }}
  >
    <Typography
      variant="overline"
      sx={{
        letterSpacing: 2,
        mb: 1,
        display: "block",
        color: "white",
      }}
    >
      PLAN YOUR TRIP
    </Typography>

    {/* Heading with white lines */}
    <Box
      sx={{
        display: { xs: "none", md: "flex" },
        alignItems: "center",
        justifyContent: "center",
        mb: 2,
        width: "100%",
      }}
    >
      <Box
        sx={{
          flexGrow: 1,
          height: "2px",
          bgcolor: "white",
          maxWidth: { xs: "120px", md: "200px" },
          mx: { xs: 1.5, md: 2 },
        }}
      />
      <Typography
        variant="h4"
        fontWeight={700}
        sx={{ whiteSpace: "nowrap", color: "white" }}
      >
        Driving to Garuda Mall
      </Typography>
      <Box
        sx={{
          flexGrow: 1,
          height: "2px",
          bgcolor: "white",
          maxWidth: { xs: "120px", md: "200px" },
          mx: { xs: 1.5, md: 2 },
        }}
      />
    </Box>

    {/* Mobile View */}
    <Box
      sx={{
        display: { xs: "flex", md: "none" },
        flexDirection: "column",
        alignItems: "center",
        mb: 2,
        width: "100%",
        color: "white",
      }}
    >
      <Typography variant="h4" fontWeight={700} sx={{ mb: 1 }}>
        DRIVING TO
      </Typography>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <Box
          sx={{
            flexGrow: 1,
            height: "2px",
            bgcolor: "white",
            maxWidth: "80px",
            mx: 1,
          }}
        />
        <Typography variant="h4" fontWeight={700} sx={{ whiteSpace: "nowrap" }}>
          GARUDA MALL?
        </Typography>
        <Box
          sx={{
            flexGrow: 1,
            height: "2px",
            bgcolor: "white",
            maxWidth: "80px",
            mx: 1,
          }}
        />
      </Box>
    </Box>

    <Typography
      variant="body1"
      sx={{
        mb: 3,
        fontSize: "1.05rem",
        lineHeight: 1.7,
        color: "white",
      }}
    >
      The Mysore City Bus Stand is only 850 meters from Garuda Mall, making it 
a quick and convenient walk for travelers arriving by bus. With such easy 
access, visitors can enjoy a hassle-free trip to the mall from the heart of 
the city’s transport hub.


    </Typography>

    <Button
      variant="contained"
      sx={{
        bgcolor: "white",
        color: "black",
        borderRadius: "30px",
        px: 2.5,
        py: 1,
        fontWeight: 700,
        textTransform: "none",
        boxShadow: 3,
        width: "fit-content",
        "&:hover": { bgcolor: "#a09e9eff" },
      }}
    >
      Plan Your Drive
    </Button>
  </Box>
</Box>





    </Box>
  );
}
