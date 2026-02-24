import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Attacks from "./pages/Attacks";
import Quiz from "./pages/Quiz";
import CTF from "./pages/CTF";
import CodingPractice from "./pages/CodingPractice";
import PasswordSecurity from "./pages/PasswordSecurity";
import CyberNews from "./pages/CyberNews";
import Leaderboard from "./pages/Leaderboard";
import Chatbot from "./pages/Chatbot";
import Courses from "./pages/Courses";
import LinuxBasics from "./pages/LinuxBasics";
import LinuxPractice from "./pages/LinuxPractice";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/attacks" element={<Attacks />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/ctf" element={<CTF />} />
            <Route path="/coding-practice" element={<CodingPractice />} />
            <Route path="/password-security" element={<PasswordSecurity />} />
            <Route path="/cyber-news" element={<CyberNews />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/chat" element={<Chatbot />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/linux-basics" element={<LinuxBasics />} />
            <Route path="/linux-practice" element={<LinuxPractice />} />
            <Route path="/profile" element={<Profile />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
