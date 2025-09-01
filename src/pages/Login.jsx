import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import {
  Eye,
  EyeOff,
  Loader2,
  PenTool,
  Shield,
  Sparkles,
  Mail,
} from "lucide-react";
import { resetPassword as apiResetPassword } from "@/lib/api";
import { Label } from "@/components/ui/label";

const Login = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showResetForm, setShowResetForm] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetSent, setResetSent] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await login(email, password);
      navigate("/write");
    } catch (error) {
      console.error("Login error:", error);
      setError(error.message || "Failed to sign in");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await apiResetPassword(resetEmail);
      setResetSent(true);
    } catch (error) {
      console.error("Reset password error:", error);
      setError(error.message || "Failed to send reset email");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12 bg-gradient-to-br from-background via-muted/10 to-primary/5">

      <div className="w-full max-w-md space-y-8 relative z-10">
        {/* Logo and welcome message */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
              <PenTool className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-left text-3xl font-bold text-foreground">
                750 Palavras
              </h1>
              <p className="mt-1.5 text-base text-muted-foreground">
                Prática diária de escrita criativa
              </p>
            </div>
          </div>
        </div>

        {!showResetForm ? (
          <>
            {/* Login form */}
            <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border/50">
              <form onSubmit={handleLogin} className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium">
                      Email
                    </Label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="seu@email.com"
                      required
                      className="w-full px-4 py-3 border border-border/50 rounded-xl bg-background/50 placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/20 transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-sm font-medium">
                      Senha
                    </Label>
                    <div className="relative">
                      <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        required
                        className="w-full px-4 py-3 pr-12 border border-border/50 rounded-xl bg-background/50 placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/20 transition-all"
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-5 w-5" />
                        ) : (
                          <Eye className="h-5 w-5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {error && (
                  <div className="bg-destructive/10 border border-destructive/20 text-destructive text-sm p-3 rounded-lg">
                    {error}
                  </div>
                )}

                <div className="space-y-3">
                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 rounded-xl font-medium"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Entrando...
                      </>
                    ) : (
                      "Entrar"
                    )}
                  </Button>

                  <button
                    type="button"
                    className="w-full text-sm text-primary hover:text-primary/80 transition-colors"
                    onClick={() => setShowResetForm(true)}
                  >
                    Esqueceu sua senha?
                  </button>

                  <button
                    type="button"
                    className="cursor-pointer w-full text-sm text-muted-foreground hover:text-foreground transition-colors"
                    onClick={() => navigate("/signup")}
                  >
                    Não tem uma conta? Cadastre-se
                  </button>
                </div>
              </form>
            </div>
          </>
        ) : (
          /* Reset Password Form */
          <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-border/50">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Mail className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-2xl font-semibold">
                {t("reset_password") || "Reset Password"}
              </h2>
              <p className="text-sm text-muted-foreground mt-2">
                {t("reset_password_description") ||
                  "We'll send you a link to reset your password"}
              </p>
            </div>

            {error && (
              <div className="bg-destructive/10 border border-destructive/20 text-destructive text-sm p-3 rounded-lg mb-4">
                {error}
              </div>
            )}

            {resetSent ? (
              <div className="text-center space-y-4">
                <div className="bg-accent/20 text-accent-foreground p-4 rounded-lg">
                  <p className="text-sm font-medium">
                    {t("reset_email_sent") || "Check your email"}
                  </p>
                  <p className="text-sm mt-1 opacity-80">
                    {t("reset_email_sent_description") ||
                      "We sent a password reset link to your email"}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setShowResetForm(false);
                    setResetSent(false);
                    setResetEmail("");
                  }}
                >
                  {t("back_to_login") || "Back to login"}
                </Button>
              </div>
            ) : (
              <form onSubmit={handleResetPassword} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="reset-email" className="text-sm font-medium">
                    {t("email") || "Email"}
                  </Label>
                  <input
                    id="reset-email"
                    type="email"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder={t("email_placeholder") || "your@email.com"}
                    required
                    className="w-full px-4 py-3 border border-border/50 rounded-xl bg-background/50 placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/20 transition-all"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      setShowResetForm(false);
                      setResetEmail("");
                      setError("");
                    }}
                  >
                    {t("cancel") || "Cancel"}
                  </Button>
                  <Button type="submit" className="flex-1" disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        {t("sending") || "Sending..."}
                      </>
                    ) : (
                      t("send_reset_link") || "Send reset link"
                    )}
                  </Button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Info section */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-muted">
              <Shield className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="text-xs text-muted-foreground">
              Privado e Seguro
            </p>
          </div>
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-muted">
              <Sparkles className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="text-xs text-muted-foreground">
              Análise Inteligente
            </p>
          </div>
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-muted">
              <PenTool className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="text-xs text-muted-foreground">
              Hábito Diário
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
