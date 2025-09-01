/*
 * ⚠️ TEMPLATE NOTICE: REPLACE THIS PAGE ⚠️
 *
 * This page is specific to text analysis functionality for a writing app.
 * You should REPLACE this entire page with your own functionality.
 *
 * This page demonstrates:
 * - Complex Firestore queries (collection queries, filters)
 * - Data processing and analysis
 * - Charts and visualizations with pure CSS
 * - URL parameters handling
 * - Responsive grid layouts
 * - Advanced state management
 *
 * Use this as reference for building your own analytics/dashboard pages,
 * then delete/replace it with your own content.
 */

import React, { useState, useEffect } from "react";
import {
  BarChart3,
  Brain,
  Clock,
  Hash,
  Smile,
  Frown,
  Meh,
  TrendingUp,
  Calendar,
  FileText,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import {
  collection,
  query,
  getDocs,
  orderBy,
  limit,
  doc,
  getDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useNavigate, useSearchParams } from "react-router-dom";

const Analysis = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const dateParam = searchParams.get("date");

  const [analysis, setAnalysis] = useState(null);
  const [entries, setEntries] = useState([]);
  const [selectedDate, setSelectedDate] = useState(dateParam || null);
  const [isLoading, setIsLoading] = useState(true);
  const [timeFrame, setTimeFrame] = useState("week"); // week, month, all

  useEffect(() => {
    if (user) {
      if (selectedDate) {
        loadSingleEntry(selectedDate);
      } else {
        loadEntries();
      }
    }
  }, [user, selectedDate, timeFrame]);

  const loadSingleEntry = async (date) => {
    if (!user) return;

    try {
      setIsLoading(true);
      const entryRef = doc(db, `users/${user.uid}/entries/${date}`);
      const entrySnap = await getDoc(entryRef);

      if (entrySnap.exists()) {
        const data = entrySnap.data();
        analyzeText([data]);
      }
    } catch (error) {
      console.error("Erro ao carregar entrada:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadEntries = async () => {
    if (!user) return;

    try {
      setIsLoading(true);
      const entriesRef = collection(db, `users/${user.uid}/entries`);
      let q;

      const now = new Date();
      let startDate;

      switch (timeFrame) {
        case "week":
          startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          break;
        case "month":
          startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
          break;
        default:
          startDate = null;
      }

      if (startDate) {
        q = query(
          entriesRef,
          orderBy("date", "desc"),
          limit(timeFrame === "all" ? 100 : 30)
        );
      } else {
        q = query(entriesRef, orderBy("date", "desc"));
      }

      const snapshot = await getDocs(q);
      const loadedEntries = [];

      snapshot.forEach((doc) => {
        const data = doc.data();
        if (!startDate || new Date(data.date) >= startDate) {
          loadedEntries.push(data);
        }
      });

      setEntries(loadedEntries);
      analyzeText(loadedEntries);
    } catch (error) {
      console.error("Erro ao carregar entradas:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const analyzeText = (entriesToAnalyze) => {
    if (!entriesToAnalyze || entriesToAnalyze.length === 0) {
      setAnalysis(null);
      return;
    }

    const allText = entriesToAnalyze.map((e) => e.content || "").join(" ");
    const words = allText
      .toLowerCase()
      .split(/\s+/)
      .filter((w) => w.length > 0);

    // Palavras mais frequentes (ignorando palavras comuns)
    const stopWords = new Set([
      "o",
      "a",
      "os",
      "as",
      "um",
      "uma",
      "de",
      "da",
      "do",
      "para",
      "com",
      "em",
      "no",
      "na",
      "por",
      "que",
      "e",
      "é",
      "eu",
      "você",
      "nós",
      "eles",
      "ela",
      "ele",
      "mas",
      "se",
      "não",
      "sim",
      "como",
      "quando",
      "onde",
      "porque",
      "muito",
      "mais",
      "menos",
      "meu",
      "minha",
      "seu",
      "sua",
      "nosso",
      "nossa",
      "este",
      "esse",
      "isso",
      "isto",
      "aquele",
      "aquilo",
    ]);

    const wordFrequency = {};
    words.forEach((word) => {
      if (!stopWords.has(word) && word.length > 3) {
        wordFrequency[word] = (wordFrequency[word] || 0) + 1;
      }
    });

    const topWords = Object.entries(wordFrequency)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);

    // Análise de tempo verbal
    const pastIndicators = [
      "foi",
      "era",
      "tinha",
      "fiz",
      "fez",
      "disse",
      "estava",
      "estive",
      "havia",
    ];
    const presentIndicators = [
      "é",
      "está",
      "tenho",
      "faço",
      "digo",
      "estou",
      "sou",
      "há",
    ];
    const futureIndicators = [
      "será",
      "vou",
      "vai",
      "vamos",
      "farei",
      "fará",
      "terei",
      "terá",
    ];

    let pastCount = 0,
      presentCount = 0,
      futureCount = 0;

    words.forEach((word) => {
      if (pastIndicators.includes(word)) pastCount++;
      if (presentIndicators.includes(word)) presentCount++;
      if (futureIndicators.includes(word)) futureCount++;
    });

    const totalTimeWords = pastCount + presentCount + futureCount;
    const timeOrientation = {
      past:
        totalTimeWords > 0 ? Math.round((pastCount / totalTimeWords) * 100) : 0,
      present:
        totalTimeWords > 0
          ? Math.round((presentCount / totalTimeWords) * 100)
          : 0,
      future:
        totalTimeWords > 0
          ? Math.round((futureCount / totalTimeWords) * 100)
          : 0,
    };

    // Análise de sentimento simples
    const positiveWords = [
      "feliz",
      "alegre",
      "amor",
      "bom",
      "ótimo",
      "maravilhoso",
      "excelente",
      "positivo",
      "sucesso",
      "conquista",
      "vitória",
      "paz",
      "tranquilo",
      "calmo",
    ];
    const negativeWords = [
      "triste",
      "ruim",
      "péssimo",
      "horrível",
      "medo",
      "ansiedade",
      "preocupação",
      "negativo",
      "fracasso",
      "derrota",
      "raiva",
      "frustração",
    ];

    let positiveCount = 0,
      negativeCount = 0;

    words.forEach((word) => {
      if (positiveWords.includes(word)) positiveCount++;
      if (negativeWords.includes(word)) negativeCount++;
    });

    let sentiment = "neutro";
    if (positiveCount > negativeCount * 1.5) sentiment = "positivo";
    else if (negativeCount > positiveCount * 1.5) sentiment = "negativo";

    // Estatísticas gerais
    const totalWords = entriesToAnalyze.reduce(
      (sum, e) => sum + (e.wordCount || 0),
      0
    );
    const avgWords = Math.round(totalWords / entriesToAnalyze.length);
    const totalChars = entriesToAnalyze.reduce(
      (sum, e) => sum + (e.charCount || 0),
      0
    );
    const completedDays = entriesToAnalyze.filter((e) => e.completed).length;

    setAnalysis({
      totalEntries: entriesToAnalyze.length,
      totalWords,
      totalChars,
      avgWords,
      completedDays,
      completionRate: Math.round(
        (completedDays / entriesToAnalyze.length) * 100
      ),
      topWords,
      timeOrientation,
      sentiment,
      sentimentCounts: { positive: positiveCount, negative: negativeCount },
      readingTime: Math.ceil(totalWords / 200),
    });
  };

  const getSentimentIcon = () => {
    if (!analysis) return null;

    switch (analysis.sentiment) {
      case "positivo":
        return <Smile className="h-8 w-8 text-green-600" />;
      case "negativo":
        return <Frown className="h-8 w-8 text-red-600" />;
      default:
        return <Meh className="h-8 w-8 text-yellow-600" />;
    }
  };

  const getSentimentLabel = () => {
    if (!analysis) return "";

    switch (analysis.sentiment) {
      case "positivo":
        return "Sentimento Positivo";
      case "negativo":
        return "Sentimento Negativo";
      default:
        return "Sentimento Neutro";
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <Brain className="h-8 w-8 animate-pulse mx-auto mb-2" />
          <p>Analisando textos...</p>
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
            <h1 className="text-lg md:text-xl font-semibold">
              Análise de Escrita
            </h1>
            <p className="text-sm text-muted-foreground">
              {selectedDate
                ? `Análise de ${new Date(
                    selectedDate + "T12:00:00"
                  ).toLocaleDateString("pt-BR")}`
                : "Insights sobre seus textos"}
            </p>
          </div>

          {selectedDate && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSelectedDate(null);
                navigate("/analysis");
              }}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Ver todas
            </Button>
          )}
        </div>
      </div>

      {!analysis ? (
        <div className="max-w-6xl mx-auto p-4 md:p-6">
          <div className="text-center py-12">
            <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">Nenhum texto para analisar</p>
            <Button className="mt-4" onClick={() => navigate("/write")}>
              Começar a escrever
            </Button>
          </div>
        </div>
      ) : (
        <div className="max-w-6xl mx-auto p-4 md:p-6">
          {/* Time Frame Selector */}
          {!selectedDate && (
            <div className="flex gap-2 mb-6">
              <Button
                variant={timeFrame === "week" ? "default" : "outline"}
                size="sm"
                onClick={() => setTimeFrame("week")}
              >
                Última semana
              </Button>
              <Button
                variant={timeFrame === "month" ? "default" : "outline"}
                size="sm"
                onClick={() => setTimeFrame("month")}
              >
                Último mês
              </Button>
              <Button
                variant={timeFrame === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setTimeFrame("all")}
              >
                Todo período
              </Button>
            </div>
          )}

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-card rounded-lg border p-4">
              <div className="flex items-center justify-between mb-2">
                <FileText className="h-5 w-5 text-muted-foreground" />
                <span className="text-2xl font-bold">
                  {analysis.totalEntries}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Dias escritos</p>
            </div>

            <div className="bg-card rounded-lg border p-4">
              <div className="flex items-center justify-between mb-2">
                <Hash className="h-5 w-5 text-muted-foreground" />
                <span className="text-2xl font-bold">
                  {analysis.totalWords.toLocaleString("pt-BR")}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Total de palavras</p>
            </div>

            <div className="bg-card rounded-lg border p-4">
              <div className="flex items-center justify-between mb-2">
                <TrendingUp className="h-5 w-5 text-muted-foreground" />
                <span className="text-2xl font-bold">{analysis.avgWords}</span>
              </div>
              <p className="text-sm text-muted-foreground">Média por dia</p>
            </div>

            <div className="bg-card rounded-lg border p-4">
              <div className="flex items-center justify-between mb-2">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <span className="text-2xl font-bold">
                  {analysis.readingTime}min
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Tempo de leitura</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Sentiment Analysis */}
            <div className="bg-card rounded-lg border p-4 md:p-6">
              <h2 className="font-semibold mb-4 flex items-center gap-2">
                <Brain className="h-5 w-5" />
                Análise de Sentimento
              </h2>

              <div className="flex items-center justify-center mb-4">
                {getSentimentIcon()}
              </div>

              <p className="text-center font-medium mb-4">
                {getSentimentLabel()}
              </p>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Palavras positivas</span>
                  <span className="font-medium">
                    {analysis.sentimentCounts.positive}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Palavras negativas</span>
                  <span className="font-medium">
                    {analysis.sentimentCounts.negative}
                  </span>
                </div>
              </div>
            </div>

            {/* Time Orientation */}
            <div className="bg-card rounded-lg border p-4 md:p-6">
              <h2 className="font-semibold mb-4 flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Orientação Temporal
              </h2>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Passado</span>
                    <span>{analysis.timeOrientation.past}%</span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600"
                      style={{ width: `${analysis.timeOrientation.past}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Presente</span>
                    <span>{analysis.timeOrientation.present}%</span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-green-600"
                      style={{ width: `${analysis.timeOrientation.present}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Futuro</span>
                    <span>{analysis.timeOrientation.future}%</span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-purple-600"
                      style={{ width: `${analysis.timeOrientation.future}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Top Words */}
            <div className="bg-card rounded-lg border p-4 md:p-6 md:col-span-2">
              <h2 className="font-semibold mb-4 flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Palavras Mais Frequentes
              </h2>

              {analysis.topWords.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {analysis.topWords.map(([word, count], index) => (
                    <span
                      key={word}
                      className="px-3 py-1 bg-muted rounded-full text-sm"
                      style={{
                        fontSize: `${Math.max(
                          12,
                          Math.min(20, 12 + (8 - index))
                        )}px`,
                        opacity: Math.max(0.6, 1 - index * 0.05),
                      }}
                    >
                      {word} ({count})
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Escreva mais para ver palavras frequentes
                </p>
              )}
            </div>

            {/* Completion Stats */}
            <div className="bg-card rounded-lg border p-4 md:p-6 md:col-span-2">
              <h2 className="font-semibold mb-4 flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Taxa de Conclusão
              </h2>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold">
                    {analysis.completionRate}%
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {analysis.completedDays} de {analysis.totalEntries} dias com
                    meta atingida
                  </p>
                </div>

                <div className="w-32 h-32">
                  <svg viewBox="0 0 36 36" className="w-full h-full">
                    <path
                      d="M18 2.0845
                        a 15.9155 15.9155 0 0 1 0 31.831
                        a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="text-muted"
                    />
                    <path
                      d="M18 2.0845
                        a 15.9155 15.9155 0 0 1 0 31.831
                        a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeDasharray={`${analysis.completionRate}, 100`}
                      className="text-green-600"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Analysis;
