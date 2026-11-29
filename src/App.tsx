import React from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { CaryoraProvider } from "./context/CaryoraContext";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { OnboardingPage } from "./pages/OnboardingPage";
import { DiscoverPage } from "./pages/DiscoverPage";
import { RoadmapPage } from "./pages/RoadmapPage";
import { ProgressPage } from "./pages/ProgressPage";

export const App: React.FC = () => {
  return (
    <CaryoraProvider>
      <BrowserRouter>
        <div className="celestial-backdrop min-h-screen flex flex-col">
          <Navbar />
          <main className="relative z-10 flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/onboarding" element={<OnboardingPage />} />
              <Route path="/discover" element={<DiscoverPage />} />
              <Route path="/roadmap" element={<RoadmapPage />} />
              <Route path="/progress" element={<ProgressPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </CaryoraProvider>
  );
};

export default App;
