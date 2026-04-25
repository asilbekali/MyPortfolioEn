"use client";

import React, { createContext, useContext, useState } from "react";

type Mode = "dark" | "light" | "blue";

type ThemeContextType = {
  mode: Mode;
  setMode: (mode: Mode) => void;
  toggleMode: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>("dark");

  const toggleMode = () => {
    setMode((prev) =>
      prev === "dark" ? "light" : prev === "light" ? "blue" : "dark",
    );
  };

  return (
    <ThemeContext.Provider value={{ mode, setMode, toggleMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside ThemeProvider");
  return context;
}
