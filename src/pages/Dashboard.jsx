/*
 * ✅ TEMPLATE PAGE: Generic Dashboard
 *
 * This is a generic dashboard template that you can customize for your app.
 * This page demonstrates common dashboard patterns and components.
 *
 * Features shown:
 * - Metrics cards with icons
 * - Responsive grid layout
 * - Loading states
 * - Empty states
 * - Action buttons
 * - User authentication check
 */

import React, { useState, useEffect } from "react";
import {
  BarChart3,
  Users,
  TrendingUp,
  Activity,
  Plus,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";

const Dashboard = () => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [metrics, setMetrics] = useState({
    totalUsers: 0,
    totalRevenue: 0,
    growthRate: 0,
    activeUsers: 0,
  });

  // [CUSTOMIZE] Replace this with your own data loading logic
  useEffect(() => {
    if (user) {
      loadDashboardData();
    }
  }, [user]);

  const loadDashboardData = async () => {
    setIsLoading(true);
    try {
      // [CUSTOMIZE] Replace with your own API calls or Firestore queries
      // Example: const response = await fetchDashboardMetrics();

      // Simulated data loading
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setMetrics({
        totalUsers: 1234,
        totalRevenue: 45678,
        growthRate: 12.5,
        activeUsers: 892,
      });
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = () => {
    loadDashboardData();
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-2" />
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card px-4 py-3 md:py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-lg md:text-xl font-semibold">Dashboard</h1>
            <p className="text-sm text-muted-foreground">
              Welcome back, {user?.displayName || "User"}!
            </p>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleRefresh}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              New Item
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4 md:p-6">
        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {/* Total Users */}
          <div className="bg-card rounded-lg border p-4">
            <div className="flex items-center justify-between mb-2">
              <Users className="h-5 w-5 text-muted-foreground" />
              <span className="text-2xl font-bold">
                {metrics.totalUsers.toLocaleString()}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">Total Users</p>
          </div>

          {/* Total Revenue */}
          <div className="bg-card rounded-lg border p-4">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="h-5 w-5 text-muted-foreground" />
              <span className="text-2xl font-bold">
                ${metrics.totalRevenue.toLocaleString()}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">Total Revenue</p>
          </div>

          {/* Growth Rate */}
          <div className="bg-card rounded-lg border p-4">
            <div className="flex items-center justify-between mb-2">
              <BarChart3 className="h-5 w-5 text-muted-foreground" />
              <span className="text-2xl font-bold text-green-600">
                +{metrics.growthRate}%
              </span>
            </div>
            <p className="text-sm text-muted-foreground">Growth Rate</p>
          </div>

          {/* Active Users */}
          <div className="bg-card rounded-lg border p-4">
            <div className="flex items-center justify-between mb-2">
              <Activity className="h-5 w-5 text-muted-foreground" />
              <span className="text-2xl font-bold">
                {metrics.activeUsers.toLocaleString()}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">Active Users</p>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <div className="bg-card rounded-lg border p-4 md:p-6">
            <h2 className="font-semibold mb-4">Recent Activity</h2>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <Activity className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Sample Activity {i}</p>
                    <p className="text-xs text-muted-foreground">
                      {i} hour{i !== 1 ? "s" : ""} ago
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-card rounded-lg border p-4 md:p-6">
            <h2 className="font-semibold mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 gap-2">
              <Button variant="outline" className="justify-start">
                <Plus className="h-4 w-4 mr-2" />
                Create New Item
              </Button>
              <Button variant="outline" className="justify-start">
                <BarChart3 className="h-4 w-4 mr-2" />
                View Analytics
              </Button>
              <Button variant="outline" className="justify-start">
                <Users className="h-4 w-4 mr-2" />
                Manage Users
              </Button>
            </div>
          </div>
        </div>

        {/* [CUSTOMIZE] Add your own sections here */}
        <div className="mt-6 bg-card rounded-lg border p-4 md:p-6">
          <h2 className="font-semibold mb-4">Your Custom Content</h2>
          <p className="text-sm text-muted-foreground mb-4">
            This is where you can add your own dashboard content. Some ideas:
          </p>
          <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1">
            <li>Charts and graphs using a charting library</li>
            <li>Recent data tables</li>
            <li>Calendar or timeline views</li>
            <li>User notifications or messages</li>
            <li>Key performance indicators specific to your app</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
