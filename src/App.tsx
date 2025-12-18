import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Login from "./pages/Login";
import TherapistDashboard from "./pages/TherapistDashboard";
import CreateActivitySelect from "./pages/CreateActivitySelect";
import ActivityAuthoring from "./pages/ActivityAuthoring";
import PreviewActivity from "./pages/PreviewActivity";
import ChildHome from "./pages/ChildHome";
import ChildActivityView from "./pages/ChildActivityView";
import ReviewSubmission from "./pages/ReviewSubmission";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/therapist/dashboard" element={<TherapistDashboard />} />
          <Route path="/therapist/create" element={<CreateActivitySelect />} />
          <Route path="/therapist/create/:activityType" element={<ActivityAuthoring />} />
          <Route path="/therapist/review/:activityId/:childId" element={<ReviewSubmission />} />
          <Route path="/preview/:activityId" element={<PreviewActivity />} />
          <Route path="/child/home" element={<ChildHome />} />
          <Route path="/child/activity/:activityId" element={<ChildActivityView />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
