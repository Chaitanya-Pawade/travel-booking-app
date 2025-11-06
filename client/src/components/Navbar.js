import React, { useContext, useState, useEffect } from "react";
import { AppBar, Toolbar, Typography, Button, Box, Avatar } from "@mui/material";
import { AuthContext } from "../context/authContext";
import { useNavigate } from "react-router-dom";
import FlightIcon from '@mui/icons-material/Flight';
import LogoutIcon from '@mui/icons-material/Logout';
import LoginIcon from '@mui/icons-material/Login';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        background: scrolled 
          ? "rgba(102, 126, 234, 0.95)" 
          : "rgba(102, 126, 234, 0.7)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
        transition: "all 0.3s ease",
        boxShadow: scrolled ? "0 8px 32px rgba(0, 0, 0, 0.1)" : "none",
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between", py: 1 }}>
        {/* Logo */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            cursor: "pointer",
            transition: "transform 0.3s ease",
            "&:hover": {
              transform: "scale(1.05)",
            },
          }}
          onClick={() => navigate("/")}
        >
          <FlightIcon
            sx={{
              fontSize: 35,
              mr: 1,
              color: "#fff",
              transform: "rotate(-45deg)",
              animation: "pulse 2s ease-in-out infinite",
              "@keyframes pulse": {
                "0%, 100%": { transform: "rotate(-45deg) scale(1)" },
                "50%": { transform: "rotate(-45deg) scale(1.1)" },
              },
            }}
          />
          <Typography
            variant="h5"
            sx={{
              fontWeight: "800",
              background: "linear-gradient(45deg, #fff, #f0f0f0)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "1px",
            }}
          >
            TravelHub
          </Typography>
        </Box>

        {/* Right side */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {user ? (
            <>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  background: "rgba(255, 255, 255, 0.15)",
                  backdropFilter: "blur(10px)",
                  borderRadius: "50px",
                  px: 2,
                  py: 0.5,
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    background: "rgba(255, 255, 255, 0.25)",
                  },
                }}
              >
                <Avatar
                  sx={{
                    width: 32,
                    height: 32,
                    mr: 1,
                    background: "linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)",
                    fontSize: "0.9rem",
                    fontWeight: "bold",
                  }}
                >
                  {user.name.charAt(0).toUpperCase()}
                </Avatar>
                <Typography
                  sx={{
                    color: "white",
                    fontWeight: "600",
                    fontSize: "0.95rem",
                  }}
                >
                  {user.name}
                </Typography>
              </Box>
              <Button
                startIcon={<LogoutIcon />}
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
                sx={{
                  color: "white",
                  fontWeight: "600",
                  borderRadius: "50px",
                  px: 3,
                  py: 1,
                  background: "rgba(255, 255, 255, 0.15)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    background: "rgba(255, 107, 139, 0.8)",
                    transform: "translateY(-2px)",
                    boxShadow: "0 4px 15px rgba(255, 107, 139, 0.4)",
                  },
                }}
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button
                startIcon={<LoginIcon />}
                onClick={() => navigate("/login")}
                sx={{
                  color: "white",
                  fontWeight: "600",
                  borderRadius: "50px",
                  px: 3,
                  py: 1,
                  background: "rgba(255, 255, 255, 0.15)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    background: "rgba(255, 255, 255, 0.25)",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                Login
              </Button>
              <Button
                startIcon={<PersonAddIcon />}
                onClick={() => navigate("/signup")}
                sx={{
                  color: "white",
                  fontWeight: "600",
                  borderRadius: "50px",
                  px: 3,
                  py: 1,
                  background: "linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)",
                  boxShadow: "0 4px 15px rgba(255, 107, 139, 0.3)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: "0 6px 20px rgba(255, 107, 139, 0.4)",
                  },
                }}
              >
                Sign Up
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;