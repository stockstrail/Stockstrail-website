"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";

const WelcomeModalDialog = dynamic(() => import("./WelcomeModalDialog"), {
  ssr: false,
});

export function WelcomeModal() {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("hasSeenWelcomeModal")) {
        return;
      }
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.has("code")) {
        return;
      }
    } catch {
      // Ignore storage access errors
    }

    // Delay showing modal by 6-8 seconds
    const delay = Math.random() * 2000 + 6000;
    const timer = setTimeout(async () => {
      try {
        const { getCurrentUser } = await import("@/lib/supabase/client");
        const user = await getCurrentUser();
        if (!user) {
          const hasSeenModal = sessionStorage.getItem("hasSeenWelcomeModal");
          if (!hasSeenModal) {
            setOpen(true);
            sessionStorage.setItem("hasSeenWelcomeModal", "true");
          }
        }
      } catch {
        const urlParams = new URLSearchParams(window.location.search);
        if (!urlParams.has("code")) {
          const hasSeenModal = sessionStorage.getItem("hasSeenWelcomeModal");
          if (!hasSeenModal) {
            setOpen(true);
            sessionStorage.setItem("hasSeenWelcomeModal", "true");
          }
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, []);

  const handleGetStarted = () => {
    setOpen(false);
    router.push("/sign-in");
  };

  if (!open) {
    return null;
  }

  return (
    <WelcomeModalDialog
      open={open}
      onOpenChange={setOpen}
      onGetStarted={handleGetStarted}
    />
  );
}
