"use client";

import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const techs = [
  "theasilbek.hq",
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Express.js",
  "NestJS",
  "Prisma",
  "MongoDB",
  "PostgreSQL",
  "Docker",
];

export default function ResponsiveAppBar() {
  const [index, setIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % techs.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const text = techs[index];
  const isBrand = text === "theasilbek.hq";

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        zIndex: 1300,
        background: "rgba(0,0,0,0.6)",
        backdropFilter: "blur(14px)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <Container maxWidth="xl">
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            flexDirection: isMobile ? "column" : "row",
            gap: isMobile ? 1 : 0,
            py: isMobile ? 1 : 0,
          }}
        >
          
          {/* LEFT ANIMATED TEXT */}

<motion.div whileHover={{ scale: 1.05, y: -2 }}>
            <Typography
              sx={{
                fontSize: isMobile ? "15px" : "17px",
                letterSpacing: "1px",
                opacity: 0.85,
                fontWeight: 500,
                cursor: "pointer",
                position: "relative",
                "&::after": {
                  content: '""',
                  position: "absolute",
                  left: 0,
                  bottom: -3,
                  width: "0%",
                  height: "2px",
                  background: "#a855f7",
                  transition: "0.3s",
                },
                "&:hover::after": {
                  width: "100%",
                },
                "&:hover": {
                  textShadow: "0 0 10px rgba(168,85,247,0.7)",
                },
              }}
            >
              Full-Stack Software Engineer
            </Typography>
          </motion.div>

          <Box
            sx={{
              height: 24,
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: isMobile ? "center" : "flex-start",
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={text}
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -18, opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                <Typography
                  sx={{
                    fontFamily: "'Roboto Mono', monospace",
                    fontWeight: 700,
                    fontSize: isMobile ? "13px" : "15px",
                    color: isBrand ? "#a855f7" : "#ffffff",
                    letterSpacing: "1px",
                  }}
                >
                  {text}
                </Typography>
              </motion.div>
            </AnimatePresence>
          </Box>

          {/* RIGHT STATIC */}
          {/* <motion.div whileHover={{ scale: 1.05, y: -2 }}>
            <Typography
              sx={{
                fontSize: isMobile ? "15px" : "17px",
                letterSpacing: "1px",
                opacity: 0.85,
                fontWeight: 500,
                cursor: "pointer",
                position: "relative",
                "&::after": {
                  content: '""',
                  position: "absolute",
                  left: 0,
                  bottom: -3,
                  width: "0%",
                  height: "2px",
                  background: "#a855f7",
                  transition: "0.3s",
                },
                "&:hover::after": {
                  width: "100%",
                },
                "&:hover": {
                  textShadow: "0 0 10px rgba(168,85,247,0.7)",
                },
              }}
            >
              Full-Stack Software Engineer
            </Typography>
          </motion.div> */}
        </Toolbar>
      </Container>
    </AppBar>
  );
}
