"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "blue" | "green" | "pink" | "yellow" | "purple" | "orange" | "red";

interface ThemeContextType {
    theme: Theme;
    setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const themes: Record<Theme, { primary: string; secondary: string; accent: string }> = {
    blue: { primary: "#3b82f6", secondary: "#eff6ff", accent: "#2563eb" },
    green: { primary: "#10b981", secondary: "#ecfdf5", accent: "#059669" },
    pink: { primary: "#ec4899", secondary: "#fdf2f8", accent: "#db2777" },
    yellow: { primary: "#f59e0b", secondary: "#fffbeb", accent: "#d97706" },
    purple: { primary: "#8b5cf6", secondary: "#f5f3ff", accent: "#7c3aed" },
    orange: { primary: "#f97316", secondary: "#fff7ed", accent: "#ea580c" },
    red: { primary: "#ef4444", secondary: "#fef2f2", accent: "#dc2626" },
};

export function ThemeProvider({ children, initialTheme = "blue" }: { children: React.ReactNode; initialTheme?: Theme }) {
    const [theme, setTheme] = useState<Theme>(initialTheme);

    useEffect(() => {
        const root = document.documentElement;
        const colors = themes[theme];
        root.style.setProperty("--primary", colors.primary);
        root.style.setProperty("--secondary", colors.secondary);
        root.style.setProperty("--accent", colors.accent);
    }, [theme]);

    return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) throw new Error("useTheme must be used within ThemeProvider");
    return context;
};
