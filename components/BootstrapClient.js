"use client";

import { useEffect } from "react";

export default function BootstrapClient() {
  useEffect(() => {
    // Import Bootstrap JS package on mount (client-side only)
    require("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return null;
}
