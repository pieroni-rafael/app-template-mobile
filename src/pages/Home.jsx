/*
 * ✅ TEMPLATE PAGE: Generic Home Page
 *
 * This is a generic home page template that you can customize for your app.
 * This page demonstrates common home page patterns and welcome screens.
 *
 * Features shown:
 * - Welcome message with user data
 * - Quick action cards
 * - Recent items/activity
 * - Navigation to other sections
 * - Responsive design
 */

import React, { useState, useEffect } from "react";
import {
  Home as HomeIcon,
  Plus,
  Activity,
  BarChart3,
  Settings,
  User,
  Bell,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [recentActivity, setRecentActivity] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // [CUSTOMIZE] Replace with your own data loading logic
  useEffect(() => {
    if (user) {
      loadHomeData();
    }
  }, [user]);

  const loadHomeData = async () => {
    setIsLoading(true);
    try {
      // [CUSTOMIZE] Replace with your own API calls or Firestore queries
      // Example: const activities = await fetchRecentActivity();

      // Simulated data loading
      await new Promise((resolve) => setTimeout(resolve, 800));

      setRecentActivity([
        {
          id: 1,
          title: "Sample Activity 1",
          time: "2 hours ago",
          type: "create",
        },
        {
          id: 2,
          title: "Sample Activity 2",
          time: "5 hours ago",
          type: "update",
        },
        { id: 3, title: "Sample Activity 3", time: "1 day ago", type: "view" },
      ]);
    } catch (error) {
      console.error("Error loading home data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const quickActions = [
    {
      title: "Create New",
      description: "Start something new",
      icon: Plus,
      color: "bg-blue-500",
      action: () => {
        // [CUSTOMIZE] Replace with your action
        console.log("Create new item");
      },
    },
    {
      title: "View Analytics",
      description: "Check your progress",
      icon: BarChart3,
      color: "bg-green-500",
      action: () => navigate("/analytics"),
    },
    {
      title: "Recent Activity",
      description: "See what's happening",
      icon: Activity,
      color: "bg-purple-500",
      action: () => {
        // [CUSTOMIZE] Replace with your action
        console.log("View activity");
      },
    },
    {
      title: "Settings",
      description: "Manage your account",
      icon: Settings,
      color: "bg-gray-500",
      action: () => navigate("/settings"),
    },
  ];

  const getActivityIcon = (type) => {
    switch (type) {
      case "create":
        return <Plus className="h-4 w-4 text-green-600" />;
      case "update":
        return <Activity className="h-4 w-4 text-blue-600" />;
      case "view":
        return <Clock className="h-4 w-4 text-gray-600" />;
      default:
        return <Activity className="h-4 w-4 text-gray-600" />;
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <HomeIcon className="h-8 w-8 animate-pulse mx-auto mb-2" />
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b px-4 py-6 md:py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">
                Welcome back{user?.displayName ? `, ${user.displayName}` : ""}!
              </h1>
              <p className="text-muted-foreground mt-1">
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Bell className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Notifications</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate("/settings")}
              >
                <User className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Profile</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4 md:p-6">
        {/* Quick Actions */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <div
                key={index}
                className="bg-card rounded-lg border p-4 cursor-pointer hover:shadow-md transition-shadow"
                onClick={action.action}
              >
                <div
                  className={`w-10 h-10 ${action.color} rounded-lg flex items-center justify-center mb-3`}
                >
                  <action.icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="font-medium text-sm mb-1">{action.title}</h3>
                <p className="text-xs text-muted-foreground">
                  {action.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <section className="bg-card rounded-lg border p-4 md:p-6">
            <h2 className="font-semibold mb-4">Recent Activity</h2>
            {recentActivity.length > 0 ? (
              <div className="space-y-3">
                {recentActivity.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex-shrink-0">
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {activity.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
                <Button variant="outline" size="sm" className="w-full mt-4">
                  View All Activity
                </Button>
              </div>
            ) : (
              <div className="text-center py-8">
                <Activity className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">
                  No recent activity
                </p>
                <Button variant="outline" size="sm" className="mt-2">
                  Get Started
                </Button>
              </div>
            )}
          </section>

          {/* Stats Overview */}
          <section className="bg-card rounded-lg border p-4 md:p-6">
            <h2 className="font-semibold mb-4">Overview</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Total Items
                </span>
                <span className="text-lg font-semibold">0</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">This Week</span>
                <span className="text-lg font-semibold">0</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  This Month
                </span>
                <span className="text-lg font-semibold">0</span>
              </div>
              <Button variant="outline" size="sm" className="w-full mt-4">
                <BarChart3 className="h-4 w-4 mr-2" />
                View Detailed Analytics
              </Button>
            </div>
          </section>
        </div>

        {/* [CUSTOMIZE] Add your own sections here */}
        <section className="mt-8 bg-card rounded-lg border p-4 md:p-6">
          <h2 className="font-semibold mb-4">Customize This Page</h2>
          <div className="text-sm text-muted-foreground space-y-2">
            <p>This is a template home page. You can customize it by:</p>
            <ul className="list-disc list-inside ml-4 space-y-1">
              <li>Replacing the quick actions with your app's main features</li>
              <li>Loading real data from your Firestore database</li>
              <li>Adding charts, graphs, or other visualizations</li>
              <li>Customizing the recent activity section</li>
              <li>Adding your own sections and components</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
