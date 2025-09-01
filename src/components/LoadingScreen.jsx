import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Loader2Icon } from "lucide-react";

const LoadingScreen = ({ message }) => {
  const { t } = useTranslation();
  const [dots, setDots] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => {
        if (prev.length >= 3) return "";
        return prev + ".";
      });
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-background">
      <Loader2Icon className="h-12 w-12 animate-spin text-primary" />
      <p className="mt-4 text-lg font-medium">
        {message || t("loading")}
        {dots}
      </p>
    </div>
  );
};

export default LoadingScreen;
