import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Toaster } from "@/components/ui/toaster";
import { useAuth } from "@/lib/auth";
import { useVersionCheck } from "@/hooks/useVersionCheck";

// Pages - [CUSTOMIZE] Update imports based on your pages
import Login from "@/pages/Login"; // ✅ Generic - ready to use
import Signup from "@/pages/Signup"; // ✅ Generic - ready to use
import Settings from "@/pages/Settings"; // ✅ Generic - ready to use

// [CUSTOMIZE] Replace these specific pages with your own:
import Write from "@/pages/Write"; // ⚠️ REPLACE - specific to writing app
import Calendar from "@/pages/Calendar"; // ⚠️ REPLACE - specific to writing app
import Analysis from "@/pages/Analysis"; // ⚠️ REPLACE - specific to writing app

// [CUSTOMIZE] Example generic pages - customize or replace:
import Home from "@/pages/Home"; // ✅ Generic template - customize
import Dashboard from "@/pages/Dashboard"; // ✅ Generic template - customize

// Components
import BottomNavigation from "@/components/BottomNavigation";
import LoadingScreen from "@/components/LoadingScreen";
import UpdateDialog from "@/components/UpdateDialog";

function App() {
  const { user, loading, authIsReady } = useAuth();
  const { currentVersion, latestVersion, showUpdateDialog, dismissUpdate } =
    useVersionCheck();

  // Protected route component
  const ProtectedRoute = ({ children }) => {
    if (loading) return <LoadingScreen />;
    if (!user) return <Navigate to="/login" />;

    return children;
  };

  if (!authIsReady) {
    return <LoadingScreen />;
  }

  if (!user) {
    return (
      <div className="w-full">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    );
  }
  return (
    <>
      <div className="h-screen flex flex-col">
        {/* Main content area */}
        <div className="flex-1 min-h-0 overflow-hidden">
          <Routes>
            {/* [CUSTOMIZE] Add your own routes here */}

            {/* ✅ Generic template pages - customize these: */}
            <Route
              path="/home"
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              }
            />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <Settings />
                </ProtectedRoute>
              }
            />

            {/* ⚠️ SPECIFIC PAGES TO REPLACE - these are from the writing app: */}
            <Route
              path="/write"
              element={
                <ProtectedRoute>
                  <Write />
                </ProtectedRoute>
              }
            />

            <Route
              path="/calendar"
              element={
                <ProtectedRoute>
                  <Calendar />
                </ProtectedRoute>
              }
            />

            <Route
              path="/analysis"
              element={
                <ProtectedRoute>
                  <Analysis />
                </ProtectedRoute>
              }
            />

            {/* [CUSTOMIZE] Change default route to your main page */}
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        </div>

        {/* Bottom Navigation */}
        {user && <BottomNavigation />}

        <Toaster />
      </div>

      {/* Version Update Dialog - renders on top of everything */}
      {showUpdateDialog && latestVersion && (
        <UpdateDialog
          currentVersion={currentVersion}
          latestVersion={latestVersion}
          onUpdate={() => window.location.reload(true)}
          onDismiss={dismissUpdate}
        />
      )}
    </>
  );
}

export default App;
