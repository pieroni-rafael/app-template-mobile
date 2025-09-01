/*
 * ⚠️ TEMPLATE NOTICE: REPLACE THIS PAGE ⚠️
 *
 * This page is specific to a writing/journaling app.
 * You should REPLACE this entire page with your own functionality.
 *
 * This page demonstrates:
 * - Firestore integration (reading/writing documents)
 * - Real-time word counting
 * - Auto-save functionality
 * - Responsive design patterns
 * - Loading states and error handling
 *
 * Use this as reference for building your own pages, then delete/replace it.
 */

import React, { useState, useEffect, useRef } from "react";
import { PenTool, Save, Clock, Target, Hash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useToast } from "@/hooks/use-toast";

const Write = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const textareaRef = useRef(null);
  const [content, setContent] = useState("");
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);
  const [todayEntry, setTodayEntry] = useState(null);
  const [streak, setStreak] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const today = new Date().toISOString().split("T")[0];
  const targetWords = 750;

  // Carregar texto do dia
  useEffect(() => {
    if (user) {
      loadTodayEntry();
      calculateStreak();
    }
  }, [user]);

  const loadTodayEntry = async () => {
    if (!user) return;

    try {
      setIsLoading(true);
      const entryRef = doc(db, `users/${user.uid}/entries/${today}`);
      const entrySnap = await getDoc(entryRef);

      if (entrySnap.exists()) {
        const data = entrySnap.data();
        setTodayEntry(data);
        setContent(data.content || "");
        setLastSaved(data.updatedAt?.toDate());
      } else {
        setContent("");
        setTodayEntry(null);
      }
    } catch (error) {
      console.error("Erro ao carregar entrada:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const calculateStreak = async () => {
    if (!user) return;

    try {
      // Calcular streak baseado em entradas consecutivas
      let currentStreak = 0;
      let checkDate = new Date();

      while (currentStreak < 365) {
        // Limite máximo de 1 ano
        const dateStr = checkDate.toISOString().split("T")[0];
        const entryRef = doc(db, `users/${user.uid}/entries/${dateStr}`);
        const entrySnap = await getDoc(entryRef);

        if (entrySnap.exists() && entrySnap.data().wordCount >= targetWords) {
          currentStreak++;
          checkDate.setDate(checkDate.getDate() - 1);
        } else if (dateStr === today) {
          // Hoje ainda pode ser completado
          checkDate.setDate(checkDate.getDate() - 1);
        } else {
          break;
        }
      }

      setStreak(currentStreak);
    } catch (error) {
      console.error("Erro ao calcular streak:", error);
    }
  };

  // Calcular contadores
  useEffect(() => {
    const words = content
      .trim()
      .split(/\s+/)
      .filter((word) => word.length > 0);
    setWordCount(words.length);
    setCharCount(content.length);
  }, [content]);

  // Auto-save
  useEffect(() => {
    const timer = setTimeout(() => {
      if (content && content !== todayEntry?.content) {
        saveEntry(true);
      }
    }, 2000); // Auto-save após 2 segundos de inatividade

    return () => clearTimeout(timer);
  }, [content]);

  const saveEntry = async (isAutoSave = false) => {
    if (!user || !content.trim()) return;

    setIsSaving(true);
    try {
      const entryData = {
        content,
        wordCount,
        charCount,
        completed: wordCount >= targetWords,
        date: today,
        updatedAt: new Date(),
        userId: user.uid,
      };

      const entryRef = doc(db, `users/${user.uid}/entries/${today}`);

      if (todayEntry) {
        await updateDoc(entryRef, entryData);
      } else {
        await setDoc(entryRef, {
          ...entryData,
          createdAt: new Date(),
        });
      }

      setTodayEntry(entryData);
      setLastSaved(new Date());

      if (!isAutoSave) {
        toast({
          title: "Texto salvo!",
          description: `${wordCount} palavras escritas`,
        });
      }

      // Recalcular streak se atingiu a meta
      if (wordCount >= targetWords) {
        calculateStreak();
      }
    } catch (error) {
      console.error("Erro ao salvar:", error);
      toast({
        title: "Erro ao salvar",
        description: "Tente novamente",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const progressPercentage = Math.min((wordCount / targetWords) * 100, 100);
  const isGoalReached = wordCount >= targetWords;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <Clock className="h-8 w-8 animate-spin mx-auto mb-2" />
          <p>Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header Desktop */}
      <div className="hidden md:block border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <PenTool className="h-5 w-5 text-muted-foreground" />
              <div>
                <h1 className="text-lg font-semibold">750 Palavras</h1>
                <p className="text-sm text-muted-foreground">
                  {new Date().toLocaleDateString("pt-BR", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              {/* Streak */}
              {streak > 0 && (
                <div className="text-center">
                  <p className="text-2xl font-bold">{streak}🔥</p>
                  <p className="text-xs text-muted-foreground">dias seguidos</p>
                </div>
              )}

              {/* Progress */}
              <div className="text-center">
                <div className="flex items-center gap-2">
                  <Target
                    className={`h-4 w-4 ${
                      isGoalReached ? "text-green-600" : "text-muted-foreground"
                    }`}
                  />
                  <span
                    className={`text-lg font-semibold ${
                      isGoalReached ? "text-green-600" : ""
                    }`}
                  >
                    {wordCount} / {targetWords}
                  </span>
                </div>
                <div className="w-32 h-2 bg-muted rounded-full overflow-hidden mt-1">
                  <div
                    className={`h-full transition-all duration-300 ${
                      isGoalReached ? "bg-green-600" : "bg-foreground/80"
                    }`}
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
              </div>

              {/* Save Status */}
              <div className="text-sm text-muted-foreground">
                {isSaving ? (
                  <span className="flex items-center gap-1">
                    <Save className="h-3 w-3 animate-pulse" />
                    Salvando...
                  </span>
                ) : lastSaved ? (
                  <span>
                    Salvo às{" "}
                    {lastSaved.toLocaleTimeString("pt-BR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                ) : null}
              </div>

              <Button
                onClick={() => saveEntry(false)}
                size="sm"
                disabled={isSaving}
              >
                <Save className="h-4 w-4 mr-2" />
                Salvar
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden border-b bg-card px-4 py-3 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-lg font-semibold">Escrever</h1>
          {streak > 0 && <span className="text-sm font-bold">{streak}🔥</span>}
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Target
              className={`h-4 w-4 ${
                isGoalReached ? "text-green-600" : "text-muted-foreground"
              }`}
            />
            <span
              className={`text-sm font-medium ${
                isGoalReached ? "text-green-600" : ""
              }`}
            >
              {wordCount}/{targetWords} palavras
            </span>
          </div>
          <Button
            onClick={() => saveEntry(false)}
            size="sm"
            variant="ghost"
            disabled={isSaving}
          >
            <Save className="h-4 w-4" />
          </Button>
        </div>
        <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden mt-2">
          <div
            className={`h-full transition-all duration-300 ${
              isGoalReached ? "bg-green-600" : "bg-foreground/80"
            }`}
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Writing Area */}
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 md:py-8">
        <textarea
          ref={textareaRef}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={`Comece a escrever... ${
            isGoalReached ? "🎉 Meta atingida!" : ""
          }`}
          className="w-full min-h-[calc(100vh-200px)] md:min-h-[calc(100vh-180px)] p-4 md:p-6 
                     bg-transparent resize-none focus:outline-none 
                     text-base md:text-lg leading-relaxed 
                     placeholder:text-muted-foreground/50"
          style={{ fontFamily: "Georgia, serif" }}
        />
      </div>
    </div>
  );
};

export default Write;
