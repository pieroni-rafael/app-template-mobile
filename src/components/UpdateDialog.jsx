import React from "react";
import { useTranslation } from "react-i18next";
import { Sparkles, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

const UpdateDialog = ({ currentVersion, latestVersion, onUpdate, onDismiss }) => {
  const { t } = useTranslation();

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in-0 duration-300">
      <div className="relative w-full max-w-md animate-in zoom-in-95 slide-in-from-bottom-4 duration-300">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 blur-3xl" />
        
        {/* Dialog content */}
        <div className="relative bg-card/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-border/50 overflow-hidden">
          {/* Header gradient */}
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          
          {/* Icon and title */}
          <div className="p-8 pb-6 text-center">
            <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6 therapeutic-glow">
              <Sparkles className="h-10 w-10 text-primary animate-pulse" />
            </div>
            
            <h2 className="text-2xl font-bold text-foreground mb-3">
              {t("update_available") || "Update Available! ✨"}
            </h2>
            
            <p className="text-muted-foreground leading-relaxed mb-6">
              {t("update_description") || 
                "A new version of the app is available with improvements and new features. Update now for the best experience."}
            </p>
            
            {/* Version info */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="px-3 py-1.5 rounded-full bg-muted/50 border border-border/50">
                <span className="text-xs text-muted-foreground">
                  {t("current") || "Current"}:
                </span>
                <span className="ml-2 text-sm font-medium text-foreground">
                  v{currentVersion}
                </span>
              </div>
              
              <RefreshCw className="h-4 w-4 text-muted-foreground" />
              
              <div className="px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
                <span className="text-xs text-primary/70">
                  {t("latest") || "Latest"}:
                </span>
                <span className="ml-2 text-sm font-medium text-primary">
                  v{latestVersion}
                </span>
              </div>
            </div>
            
            {/* Features list */}
            <div className="text-left bg-muted/30 rounded-2xl p-4 mb-6">
              <p className="text-xs font-medium text-muted-foreground mb-2">
                {t("whats_new") || "What's new:"}
              </p>
              <ul className="space-y-1.5 text-sm text-foreground/80">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">•</span>
                  <span>{t("update_feature_1") || "Performance improvements and bug fixes"}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">•</span>
                  <span>{t("update_feature_2") || "Enhanced therapy session scheduling"}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">•</span>
                  <span>{t("update_feature_3") || "Better chat experience"}</span>
                </li>
              </ul>
            </div>
            
            {/* Action button */}
            <Button
              onClick={onUpdate}
              size="lg"
              className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground font-medium rounded-2xl h-12 shadow-lg therapeutic-glow transition-all duration-200 hover:scale-[1.02]"
            >
              <RefreshCw className="h-5 w-5 mr-2" />
              {t("update_now") || "Update Now"}
            </Button>
            
            {/* Skip option */}
            <button
              onClick={onDismiss}
              className="mt-4 text-xs text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              {t("update_later") || "Remind me later"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateDialog;