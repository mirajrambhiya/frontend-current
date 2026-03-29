import { createRootRoute, Outlet, useLocation } from "@tanstack/react-router";
import { useEffect } from "react";

import NavBar from "@/components/navigation";
import Footer from "@/components/footer";
import GreenMindAI from "@/components/GreenMindAI";
import WhatsAppButton from "@/components/WhatsAppButton";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export const Route = createRootRoute({
  component: () => (
    <>
      <ScrollToTop />
      <NavBar />
      <main className="min-h-screen">
        <Outlet />
      </main>
      <Footer />
      <GreenMindAI />
      <WhatsAppButton />
    </>
  ),
  notFoundComponent: () => (
    <div className="py-20 text-center">
      <h1 className="text-2xl font-semibold">Page Not Configured</h1>
      <p className="mt-2 text-sm text-gray-500">
        This menu item exists but the page is not configured yet.
      </p>
    </div>
  ),
});
