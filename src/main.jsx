import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import { registerSW } from "virtual:pwa-register";
import "./i18n";
import { AuthProvider } from "./lib/auth.jsx";

// Register service worker
const updateSW = registerSW({
  onNeedRefresh() {
    if (confirm("Nova versão disponível. Recarregar?")) {
      updateSW(true);
    }
  },
  onOfflineReady() {
    console.log("App pronto para uso offline");
  },
});

// Mobile viewport height fix
function setViewportHeight() {
  // Get the actual viewport height and set it as a CSS variable
  const vh = window.innerHeight;
  document.documentElement.style.setProperty("--viewport-height", `${vh}px`);
}

// Set the viewport height on load
setViewportHeight();

// Update on resize (for device rotation, etc.)
window.addEventListener("resize", setViewportHeight);

// Update on orientation change (mobile devices)
window.addEventListener("orientationchange", () => {
  // Small delay to ensure the new dimensions are available
  setTimeout(setViewportHeight, 100);
});

// iOS Safari specific fix - update when keyboard appears/disappears
window.addEventListener("focusin", () => {
  setTimeout(setViewportHeight, 300);
});

window.addEventListener("focusout", () => {
  setTimeout(setViewportHeight, 300);
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <div className="min-h-full-mobile flex justify-center bg-muted/40">
    {/* Phone-like card wrapper */}
    <div className="relative flex flex-col w-full max-w-lg bg-background sm:border sm:border-border sm:rounded-2xl sm:shadow-lg h-full-mobile">
      <BrowserRouter>
        <AuthProvider>
          <App />
        </AuthProvider>
      </BrowserRouter>
    </div>
  </div>
);
