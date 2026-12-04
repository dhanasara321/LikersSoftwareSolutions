import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import ScrollToTop from "@/components/ScrollToTop";
import { RouteTransition } from "@/components/site/RouteTransition";
import { SmoothScroll } from "@/components/site/SmoothScroll";

import Index from "./pages/Index";
import Work from "./pages/Work";
import ProjectDetail from "./pages/ProjectDetail";
import Courses from "./pages/Courses";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-ink focus:px-4 focus:py-3 focus:text-sm focus:text-paper"
      >
        Skip to content
      </a>

      <SmoothScroll />
      <ScrollToTop />
      <RouteTransition />

      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/:slug" element={<ProjectDetail />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="/portfolio" element={<Navigate to="/work" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
