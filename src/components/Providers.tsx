"use client";

import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "@/context/ThemeContext";

export default function Providers({ children, session, theme }: { children: React.ReactNode; session: any; theme: any }) {
    return (
        <SessionProvider session={session}>
            <ThemeProvider initialTheme={theme || "blue"}>
                {children}
            </ThemeProvider>
        </SessionProvider>
    );
}
