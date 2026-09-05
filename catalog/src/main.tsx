import { ThemeProvider } from "next-themes";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* The catalog hands theme ownership to next-themes because the
        theme-toggle Entry depends on it. A demo that drove a private copy of
        the state would prove nothing about the component being previewed. */}
    <ThemeProvider attribute="class" storageKey="workbench-theme" enableSystem>
      <App />
    </ThemeProvider>
  </StrictMode>,
);
