import React, { useContext, useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  Container,
  Grid,
  Card,
  CardContent,
  CircularProgress,
  Chip,
} from "@mui/material";
import { AuthContext } from "../context/authContext";
import { useNavigate } from "react-router-dom";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";
import HotelIcon from "@mui/icons-material/Hotel";
import ExploreIcon from "@mui/icons-material/Explore";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import { Globe } from "lucide-react";

const Home = () => {
  const { user, loading } = useContext(AuthContext);
  const navigate = useNavigate();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        }}
      >
        <CircularProgress sx={{ color: "#fff" }} />
      </Box>
    );
  }

  const services = [
    {
      icon: <FlightTakeoffIcon sx={{ fontSize: 50 }} />,
      title: "Flights",
      desc: "Book domestic & international flights",
      color: "#667eea",
    },
    {
      icon: <DirectionsBusIcon sx={{ fontSize: 50 }} />,
      title: "Buses",
      desc: "Comfortable bus journeys",
      color: "#f093fb",
    },
    {
      icon: <HotelIcon sx={{ fontSize: 50 }} />,
      title: "Hotels",
      desc: "Find perfect accommodations",
      color: "#4facfe",
    },
    {
      icon: <ExploreIcon sx={{ fontSize: 50 }} />,
      title: "Tours",
      desc: "Discover amazing experiences",
      color: "#43e97b",
    },
  ];

  const popularDestinations = [
    { name: "Paris", country: "France", image: "🗼", price: "$899" },
    { name: "Tokyo", country: "Japan", image: "🗾", price: "$1,299" },
    { name: "Dubai", country: "UAE", image: "🏙️", price: "$749" },
    { name: "Bali", country: "Indonesia", image: "🏝️", price: "$649" },
    { name: "New York", country: "USA", image: "🗽", price: "$999" },
    { name: "London", country: "UK", image: "🏰", price: "$849" },
  ];

  const recentBookings = [
    { destination: "Paris", date: "Dec 15, 2024", type: "Flight", status: "Confirmed" },
    { destination: "Dubai", date: "Jan 10, 2025", type: "Hotel", status: "Pending" },
    { destination: "Bali", date: "Feb 20, 2025", type: "Tour", status: "Confirmed" },
  ];

  return (
    <Box
      sx={{
        position: "relative",
        minHeight: "100vh",
        width: "100%",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        overflowX: "hidden", // Prevent horizontal scroll
        overflowY: "auto",   // Allow vertical scroll only
      }}
    >
      {/* Animated Background Elements */}
      <Box
        sx={{
          position: "fixed", // Changed from absolute to fixed
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.1,
          pointerEvents: "none",
          overflow: "hidden",
        }}
      >
        {[...Array(20)].map((_, i) => (
          <Box
            key={i}
            sx={{
              position: "absolute",
              width: Math.random() * 100 + 50,
              height: Math.random() * 100 + 50,
              borderRadius: "50%",
              background: "white",
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `float ${Math.random() * 10 + 10}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
              "@keyframes float": {
                "0%, 100%": { transform: "translateY(0px)" },
                "50%": {
                  transform: `translateY(${Math.random() * 50 - 25}px)`,
                },
              },
            }}
          />
        ))}
      </Box>

      {/* Animated Plane - Fixed positioning */}
      <Box
        sx={{
          position: "fixed", // Changed from absolute
          top: "15%",
          left: "-100px",
          animation: "flyPlane 20s linear infinite",
          zIndex: 1,
          "@keyframes flyPlane": {
            "0%": { left: "-100px", top: "15%" },
            "50%": { left: "calc(100% + 100px)", top: "20%" }, // Fixed calc
            "51%": { left: "calc(100% + 100px)", top: "25%", transform: "scaleX(-1)" },
            "100%": { left: "-100px", top: "30%", transform: "scaleX(-1)" },
          },
        }}
      >
        <FlightTakeoffIcon
          sx={{
            fontSize: 60,
            color: "rgba(255,255,255,0.6)",
            filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))",
          }}
        />
      </Box>

      {/* Animated Bus - Fixed positioning */}
      <Box
        sx={{
          position: "fixed", // Changed from absolute
          bottom: "20%",
          right: "-100px",
          animation: "driveBus 15s linear infinite",
          zIndex: 1,
          "@keyframes driveBus": {
            "0%": { right: "-100px" },
            "50%": { right: "calc(100% + 100px)" }, // Fixed calc
            "51%": { right: "calc(100% + 100px)", transform: "scaleX(-1)" },
            "100%": { right: "-100px", transform: "scaleX(-1)" },
          },
        }}
      >
        <DirectionsBusIcon
          sx={{
            fontSize: 60,
            color: "rgba(255,255,255,0.6)",
            filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))",
          }}
        />
      </Box>

      {/* Parallax cursor effect */}
      <Box
        sx={{
          position: "fixed", // Changed from absolute
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)",
          pointerEvents: "none",
          transform: `translate(${mousePosition.x - 300}px, ${mousePosition.y - 300}px)`,
          transition: "transform 0.2s ease-out",
          zIndex: 0,
        }}
      />

      <Container
        maxWidth="lg"
        sx={{ 
          position: "relative", 
          zIndex: 2, 
          pt: { xs: 12, md: 14 }, 
          pb: 6,
          px: { xs: 2, sm: 3 } // Responsive padding
        }}
      >
        {/* Hero Section */}
        <Box
          sx={{
            textAlign: "center",
            color: "white",
            mb: 6,
            animation: "fadeInUp 1s ease-out",
            "@keyframes fadeInUp": {
              from: { opacity: 0, transform: "translateY(30px)" },
              to: { opacity: 1, transform: "translateY(0)" },
            },
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: { xs: 1, md: 2 },
              mb: 2,
            }}
          >
            <Typography
              variant="h2"
              fontWeight="800"
              sx={{
                fontSize: { xs: "2rem", sm: "2.5rem", md: "3.5rem" },
                textShadow: "0 4px 20px rgba(0,0,0,0.3)",
                background: "linear-gradient(45deg, #fff, #f0f0f0)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Your Journey Starts Here
            </Typography>
            <Globe
              size={40}
              color="#00BFFF"
              style={{
                animation: "spin 8s linear infinite",
                filter: "drop-shadow(0 0 5px rgba(0,191,255,0.6))",
              }}
            />
          </Box>

          <style>
            {`
              @keyframes spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
              }
            `}
          </style>

          <Typography
            variant="h5"
            sx={{
              fontSize: { xs: "1rem", sm: "1.2rem", md: "1.4rem" },
              opacity: 0.95,
              fontWeight: 300,
              mb: 3,
              px: { xs: 2, sm: 0 }
            }}
          >
            Discover amazing destinations, book flights, buses & more
          </Typography>

          {!user && (
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate("/signup")}
              sx={{
                mt: 2,
                px: { xs: 4, sm: 6 },
                py: { xs: 1.5, sm: 2 },
                fontSize: { xs: "1rem", sm: "1.1rem" },
                fontWeight: "bold",
                background: "linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)",
                borderRadius: "50px",
                boxShadow: "0 8px 30px rgba(255, 105, 135, .3)",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-3px)",
                  boxShadow: "0 12px 40px rgba(255, 105, 135, .4)",
                },
              }}
            >
              Start Your Adventure
            </Button>
          )}
        </Box>

        {/* Services Cards */}
        <Grid container spacing={3} sx={{ mb: 6 }}>
          {services.map((service, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  height: "100%",
                  background: "rgba(255, 255, 255, 0.1)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  borderRadius: "20px",
                  transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                  cursor: "pointer",
                  animation: `fadeInUp 0.8s ease-out ${index * 0.1}s backwards`,
                  "&:hover": {
                    transform: "translateY(-10px) scale(1.03)",
                    boxShadow: `0 15px 40px ${service.color}40`,
                    background: "rgba(255, 255, 255, 0.15)",
                    "& .service-icon": {
                      transform: "scale(1.15) rotate(8deg)",
                    },
                  },
                }}
              >
                <CardContent sx={{ textAlign: "center", p: 3 }}>
                  <Box
                    className="service-icon"
                    sx={{
                      color: service.color,
                      mb: 2,
                      transition: "transform 0.4s ease",
                      filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.2))",
                    }}
                  >
                    {service.icon}
                  </Box>
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    color="white"
                    gutterBottom
                  >
                    {service.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "rgba(255,255,255,0.8)" }}
                  >
                    {service.desc}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Popular Destinations Section */}
        <Box sx={{ mb: 6 }}>
          <Typography
            variant="h3"
            fontWeight="bold"
            color="white"
            textAlign="center"
            sx={{ mb: 4, fontSize: { xs: "2rem", md: "3rem" } }}
          >
            Popular Destinations
          </Typography>
          <Grid container spacing={3}>
            {popularDestinations.map((dest, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card
                  sx={{
                    background: "rgba(255, 255, 255, 0.12)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    borderRadius: "16px",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      boxShadow: "0 12px 30px rgba(0,0,0,0.2)",
                      background: "rgba(255, 255, 255, 0.18)",
                    },
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        mb: 2,
                      }}
                    >
                      <Typography variant="h2" sx={{ fontSize: "3rem" }}>
                        {dest.image}
                      </Typography>
                      <Chip
                        label={dest.price}
                        size="small"
                        sx={{
                          background: "linear-gradient(45deg, #FE6B8B, #FF8E53)",
                          color: "white",
                          fontWeight: "bold",
                        }}
                      />
                    </Box>
                    <Typography variant="h6" fontWeight="bold" color="white">
                      {dest.name}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)" }}>
                      {dest.country}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* User-specific sections */}
        {user && (
          <>
            {/* Recent Bookings */}
            <Box sx={{ mb: 6 }}>
              <Typography
                variant="h3"
                fontWeight="bold"
                color="white"
                textAlign="center"
                sx={{ mb: 4, fontSize: { xs: "2rem", md: "3rem" } }}
              >
                Your Recent Bookings
              </Typography>
              <Grid container spacing={3}>
                {recentBookings.map((booking, index) => (
                  <Grid item xs={12} md={4} key={index}>
                    <Card
                      sx={{
                        background: "rgba(255, 255, 255, 0.12)",
                        backdropFilter: "blur(10px)",
                        border: "1px solid rgba(255, 255, 255, 0.2)",
                        borderRadius: "16px",
                      }}
                    >
                      <CardContent>
                        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2, flexWrap: "wrap", gap: 1 }}>
                          <Typography variant="h6" color="white" fontWeight="bold">
                            {booking.destination}
                          </Typography>
                          <Chip
                            label={booking.status}
                            size="small"
                            color={booking.status === "Confirmed" ? "success" : "warning"}
                            sx={{ fontWeight: "bold" }}
                          />
                        </Box>
                        <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.8)", mb: 1 }}>
                          {booking.type} • {booking.date}
                        </Typography>
                        <Button
                          size="small"
                          sx={{
                            color: "#FFD700",
                            fontWeight: "bold",
                            "&:hover": { background: "rgba(255,215,0,0.1)" },
                          }}
                        >
                          View Details →
                        </Button>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>

            {/* Special Offers */}
            <Box
              sx={{
                mb: 6,
                p: { xs: 3, sm: 5 },
                background: "rgba(255, 255, 255, 0.1)",
                backdropFilter: "blur(10px)",
                borderRadius: "20px",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                textAlign: "center",
              }}
            >
              <LocalOfferIcon sx={{ fontSize: { xs: 50, md: 60 }, color: "#FFD700", mb: 2 }} />
              <Typography 
                variant="h4" 
                fontWeight="bold" 
                color="white" 
                gutterBottom
                sx={{ fontSize: { xs: "1.5rem", md: "2rem" } }}
              >
                Exclusive Member Offers
              </Typography>
              <Typography 
                variant="body1" 
                sx={{ 
                  color: "rgba(255,255,255,0.8)", 
                  mb: 3,
                  fontSize: { xs: "0.9rem", md: "1rem" }
                }}
              >
                Get up to 30% off on your next booking!
              </Typography>
              <Button
                variant="contained"
                sx={{
                  background: "linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)",
                  px: 4,
                  py: 1.5,
                  fontWeight: "bold",
                  borderRadius: "50px",
                }}
              >
                Explore Deals
              </Button>
            </Box>
          </>
        )}

        {/* Stats Section */}
        <Box
          sx={{
            p: { xs: 3, sm: 4 },
            background: "rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(10px)",
            borderRadius: "20px",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            animation: "fadeIn 1.5s ease-out",
            "@keyframes fadeIn": {
              from: { opacity: 0 },
              to: { opacity: 1 },
            },
          }}
        >
          <Grid container spacing={3} textAlign="center">
            {[
              { number: "500+", label: "Destinations" },
              { number: "10K+", label: "Happy Travelers" },
              { number: "50+", label: "Airlines" },
              { number: "24/7", label: "Support" },
            ].map((stat, i) => (
              <Grid item xs={6} md={3} key={i}>
                <Typography 
                  variant="h3" 
                  fontWeight="bold" 
                  color="white"
                  sx={{ fontSize: { xs: "2rem", md: "3rem" } }}
                >
                  {stat.number}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ 
                    color: "rgba(255,255,255,0.8)",
                    fontSize: { xs: "0.9rem", md: "1rem" }
                  }}
                >
                  {stat.label}
                </Typography>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default Home;