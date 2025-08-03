import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "@/components/Layout";
import Index from "./pages/Index";
import CRM from "./pages/CRM";
import AI from "./pages/AI";
import Boletos from "./pages/Boletos";
import WhatsAppGPT from "./pages/WhatsAppGPT";
import Atendentes from "./pages/Atendentes";
import Configuracoes from "./pages/Configuracoes";
import Tutorial from "./pages/Tutorial";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout><Index /></Layout>} />
          <Route path="/whatsapp-gpt" element={<Layout><WhatsAppGPT /></Layout>} />
          <Route path="/crm" element={<Layout><CRM /></Layout>} />
          <Route path="/ai" element={<Layout><AI /></Layout>} />
          <Route path="/boletos" element={<Layout><Boletos /></Layout>} />
          <Route path="/atendentes" element={<Layout><Atendentes /></Layout>} />
          <Route path="/configuracoes" element={<Layout><Configuracoes /></Layout>} />
          <Route path="/tutorial" element={<Layout><Tutorial /></Layout>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
