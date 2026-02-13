import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Welcome from "./pages/Welcome";
import HomePage from "./pages/HomePage";
import Timeline from "./pages/Timeline";
import Gallery from "./pages/Gallery";
import Memories from "./pages/Memories";
import OpenWhen from "./pages/OpenWhen";
import Reasons from "./pages/Reasons";
import Surprise from "./pages/Surprise";
import Letters from "./pages/Letters";
import Growth from "./pages/Growth";
import Vault from "./pages/Vault";
import Ending from "./pages/Ending";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/memories" element={<Memories />} />
          <Route path="/open-when" element={<OpenWhen />} />
          <Route path="/reasons" element={<Reasons />} />
          <Route path="/surprise" element={<Surprise />} />
          <Route path="/letters" element={<Letters />} />
          <Route path="/growth" element={<Growth />} />
          <Route path="/vault" element={<Vault />} />
          <Route path="/ending" element={<Ending />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
