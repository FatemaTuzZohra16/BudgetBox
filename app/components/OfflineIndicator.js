"use client";
import { useEffect, useState } from "react";

export default function OfflineIndicator() {
  const [online, setOnline] = useState(true);

  useEffect(() => {
    setOnline(navigator.onLine);
    window.addEventListener("online", () => setOnline(true));
    window.addEventListener("offline", () => setOnline(false));
  }, []);

  if (online) return null;

  return (
    <div className="bg-red-500 text-white p-2 text-center">
      You’re offline — changes will be saved locally.
    </div>
  );
}
