import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { initTracking } from "@/lib/tracking";

// Backup: if Zoho still stuck this page inside the form iframe, leave it.
if (window.top && window.top !== window.self) {
  try {
    document.documentElement.style.visibility = "hidden";
    window.top.location.replace(window.location.href);
  } catch {
    // Parent is on another site.
  }
}

// Capture UTM / click-id params on landing and forward them on the embedded form.
initTracking();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
