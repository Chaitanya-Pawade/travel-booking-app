import React, { useState, useContext } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Alert,
  CircularProgress,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { AuthContext } from "../context/authContext";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";

const Signup = () => {
  const { signup } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setError("");
    setIsLoading(true);

    try {
      await signup(data.name, data.email, data.password);
      setTimeout(() => {
        navigate("/");
      }, 300);
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
      setIsLoading(false);
    }
  };

  return (
   <Box
  sx={{
    height: "100vh",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    overflow: "hidden",
    boxSizing: "border-box",
    paddingTop: "100px", // Fixed navbar height
    paddingBottom: "20px",
    paddingLeft: "16px",
    paddingRight: "16px",
    position: "relative",
  }}
>
      {/* Floating bubbles */}
      {[...Array(8)].map((_, i) => (
        <Box
          key={i}
          sx={{
            position: "absolute",
            width: Math.random() * 200 + 80,
            height: Math.random() * 200 + 80,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.08)",
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animation: `float ${Math.random() * 12 + 10}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 4}s`,
            "@keyframes float": {
              "0%, 100%": { transform: "translateY(0)" },
              "50%": { transform: "translateY(-20px)" },
            },
          }}
        />
      ))}

      <Paper
        elevation={8}
        sx={{
          p: { xs: 3, sm: 4 },
          width: "90%",
          maxWidth: 420,
          borderRadius: 4,
          backdropFilter: "blur(20px)",
          background: "rgba(255,255,255,0.15)",
          border: "1px solid rgba(255,255,255,0.2)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
          position: "relative",
          zIndex: 1,
          textAlign: "center",
        }}
      >
        <FlightTakeoffIcon
          sx={{
            fontSize: 50,
            color: "#fff",
            transform: "rotate(-45deg)",
            mb: 1,
            filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.2))",
          }}
        />

        <Typography
          variant="h4"
          fontWeight="bold"
          sx={{
            color: "#fff",
            textShadow: "0 2px 8px rgba(0,0,0,0.3)",
            mb: 0.5,
          }}
        >
          Join TravelHub
        </Typography>

        <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.8)", mb: 2.5 }}>
          Create your account to start exploring
        </Typography>

        {error && (
          <Alert
            severity="error"
            sx={{
              mb: 2,
              background: "rgba(255,255,255,0.9)",
              borderRadius: "10px",
            }}
          >
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
          <TextField
            label="Full Name"
            fullWidth
            margin="dense"
            {...register("name", {
              required: "Full name is required",
              minLength: { value: 3, message: "At least 3 characters" },
            })}
            error={!!errors.name}
            helperText={errors.name?.message}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonIcon sx={{ color: "rgba(255,255,255,0.8)" }} />
                </InputAdornment>
              ),
            }}
            sx={textFieldStyles}
          />

          <TextField
            label="Email"
            type="email"
            fullWidth
            margin="dense"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email",
              },
            })}
            error={!!errors.email}
            helperText={errors.email?.message}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon sx={{ color: "rgba(255,255,255,0.8)" }} />
                </InputAdornment>
              ),
            }}
            sx={textFieldStyles}
          />

          <TextField
            label="Password"
            type={showPassword ? "text" : "password"}
            fullWidth
            margin="dense"
            {...register("password", {
              required: "Password is required",
              minLength: { value: 6, message: "At least 6 characters" },
            })}
            error={!!errors.password}
            helperText={errors.password?.message}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon sx={{ color: "rgba(255,255,255,0.8)" }} />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                    sx={{ color: "rgba(255,255,255,0.8)" }}
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={textFieldStyles}
          />

          <Button
            variant="contained"
            fullWidth
            type="submit"
            disabled={isLoading}
            sx={{
              mt: 2.5,
              py: 1.3,
              fontWeight: "bold",
              fontSize: "1.05rem",
              borderRadius: "12px",
              background: "linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)",
              boxShadow: "0 4px 20px rgba(255,107,139,0.4)",
              "&:hover": {
                transform: "translateY(-2px)",
                boxShadow: "0 6px 25px rgba(255,107,139,0.5)",
              },
            }}
          >
            {isLoading ? <CircularProgress size={24} sx={{ color: "white" }} /> : "Sign Up"}
          </Button>

          <Typography
            variant="body2"
            sx={{ mt: 2.5, color: "rgba(255,255,255,0.9)", textAlign: "center" }}
          >
            Already have an account?{" "}
            <Link
              to="/login"
              style={{
                color: "#FFD700",
                textDecoration: "none",
                fontWeight: "bold",
              }}
            >
              Login
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};

const textFieldStyles = {
  "& .MuiOutlinedInput-root": {
    color: "white",
    background: "rgba(255,255,255,0.1)",
    borderRadius: "12px",
    "& fieldset": { borderColor: "rgba(255,255,255,0.3)" },
    "&:hover fieldset": { borderColor: "rgba(255,255,255,0.5)" },
    "&.Mui-focused fieldset": { borderColor: "rgba(255,255,255,0.8)" },
  },
  "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.8)" },
  "& .MuiFormHelperText-root": { color: "#ffb6b6" },
};

export default Signup;