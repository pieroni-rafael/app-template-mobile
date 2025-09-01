// Version configuration
// Update this file when deploying new versions

export const VERSION_CONFIG = {
  // Current frontend version - should match backend version
  CURRENT_VERSION: "1.1.5",

  // Minimum time between update prompts (in hours)
  UPDATE_REMINDER_INTERVAL: 24,

  // Version history for changelog
  CHANGELOG: {
    "1.0.1": [
      "Performance improvements and bug fixes",
      "Enhanced therapy session scheduling",
      "Better chat experience with improved tool processing",
      "Optimized data fetching in Schedule page",
      "Fixed date parsing for therapy sessions",
    ],
    "1.0.0": [
      "Initial release",
      "Chat therapy with AI coach",
      "Task management system",
      "Schedule and activity tracking",
      "Multi-language support (PT, EN, ES)",
    ],
  },
};
