import React from "react";
import { useNavigate } from "react-router-dom";
import { Container } from "react-bootstrap";

const HomePage = () => {
  const navigate = useNavigate();

  const styles = {
    wrapper: {
      minHeight: "100vh",
      backgroundImage: 'url("src/assets/bg01.jpg")',
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      overflow: "hidden",
      color: "white",
      padding: "20px",
      textAlign: "center",
    },
    overlay: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "rgba(0, 0, 0, 0.7)",
      zIndex: 1,
    },
    content: {
      position: "relative",
      zIndex: 2,
      maxWidth: "800px",
      margin: "0 auto",
      padding: "20px",
    },
    heading: {
      fontSize: "clamp(2.5rem, 5vw, 4rem)",
      fontWeight: "800",
      marginBottom: "20px",
      letterSpacing: "1px",
      lineHeight: "1.2",
      fontFamily: "'c",
      textShadow: "2px 2px 6px rgba(0,0,0,0.6)",
    },
    description: {
      fontSize: "clamp(1rem, 2.5vw, 1.3rem)",
      marginBottom: "30px",
      fontWeight: "400",
      lineHeight: "1.5",
      color: "#ddd",
    },
    button: {
      padding: "7px 20px",
      fontSize: "1.2rem",
      borderRadius: "20px",
      backgroundColor: "white",
      color: "gray",
      fontWeight: "500",
      border: "none",
      transition: "all 0.3s ease-in-out",
      cursor: "pointer",
      boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
    },
    buttonHover: {
      backgroundColor: "#333",
      color: "white",
      transform: "scale(1.08)",
    },
  };

  const [hover, setHover] = React.useState(false);

  return (
    <Container fluid style={styles.wrapper}>
      <div style={styles.overlay}></div>
      <div style={styles.content}>
        <h1 style={styles.heading}>College Database System</h1>
        <button
          style={
            hover ? { ...styles.button, ...styles.buttonHover } : styles.button
          }
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onClick={() => navigate("/login")}
        >
          Go to Login
        </button>
      </div>
    </Container>
  );
};

export default HomePage;
