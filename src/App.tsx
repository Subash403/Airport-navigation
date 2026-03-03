import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { AirportProvider } from "@/contexts/AirportContext";
import { AppLayout } from "@/components/layout/AppLayout";
import { MasterLayoutMap } from "@/components/maps/MasterLayoutMap";
import { TerminalLayoutMap } from "@/components/maps/TerminalLayoutMap";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AirportProvider>
      <AppLayout>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<MasterLayoutMap />} />
            <Route path="/terminal/:id" element={<TerminalLayoutMap />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </AppLayout>
    </AirportProvider>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
