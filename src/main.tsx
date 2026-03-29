import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import "./index.css";
import { router } from "./routes";
import { LanguageProvider } from "./context/LanguageContext";

// Suppress external library errors in production (e.g., Google Translate ErrorUtils)
if (import.meta.env.PROD) {
  // Suppress console errors from external scripts
  const originalError = console.error;
  console.error = (...args) => {
    // Filter out Google Translate ErrorUtils errors
    const errorString = args.join(" ");
    if (
      errorString.includes("ErrorUtils") ||
      errorString.includes("fburl.com") ||
      errorString.includes("Could not find element")
    ) {
      return;
    }
    originalError.apply(console, args);
  };

  // Suppress unhandled errors from external scripts
  window.addEventListener("error", (event) => {
    if (
      event.message?.includes("ErrorUtils") ||
      event.filename?.includes("translate.google") ||
      event.message?.includes("Could not find element")
    ) {
      event.preventDefault();
      return false;
    }
  });
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LanguageProvider>
      <RouterProvider router={router} />
    </LanguageProvider>
  </StrictMode>
);
