/*
 * ⚠️ TEMPLATE NOTICE: REPLACE THIS PAGE ⚠️
 *
 * This page is specific to a calendar view for a writing/journaling app.
 * You should REPLACE this entire page with your own functionality.
 *
 * This page demonstrates:
 * - Calendar UI implementation
 * - Date calculations and manipulation
 * - Firestore data aggregation by dates
 * - Interactive calendar components
 * - Navigation between months/years
 * - Visual data representation on calendar
 *
 * Use this as reference for building your own calendar/timeline views,
 * then delete/replace it with your own content.
 */

import React, { useState, useEffect } from "react";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Flame,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { collection, query, where, getDocs, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useNavigate } from "react-router-dom";

const Calendar = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [entries, setEntries] = useState({});
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [stats, setStats] = useState({
    totalWords: 0,
    totalDays: 0,
    completedDays: 0,
    currentStreak: 0,
    longestStreak: 0,
    averageWords: 0,
  });

  const monthNames = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
  ];

  const weekDays = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

  useEffect(() => {
    if (user) {
      loadMonthEntries();
      calculateStats();
    }
  }, [user, currentDate]);

  const loadMonthEntries = async () => {
    if (!user) return;

    try {
      const year = currentDate.getFullYear();
      const month = currentDate.getMonth();
      const startDate = new Date(year, month, 1).toISOString().split("T")[0];
      const endDate = new Date(year, month + 1, 0).toISOString().split("T")[0];

      const entriesRef = collection(db, `users/${user.uid}/entries`);
      const q = query(
        entriesRef,
        where("date", ">=", startDate),
        where("date", "<=", endDate)
      );

      const snapshot = await getDocs(q);
      const monthEntries = {};

      snapshot.forEach((doc) => {
        const data = doc.data();
        monthEntries[data.date] = data;
      });

      setEntries(monthEntries);
    } catch (error) {
      console.error("Erro ao carregar entradas:", error);
    }
  };

  const calculateStats = async () => {
    if (!user) return;

    try {
      const entriesRef = collection(db, `users/${user.uid}/entries`);
      const q = query(entriesRef, orderBy("date", "desc"));
      const snapshot = await getDocs(q);

      let totalWords = 0;
      let completedDays = 0;
      let currentStreak = 0;
      let longestStreak = 0;
      let tempStreak = 0;
      let lastDate = null;
      const today = new Date().toISOString().split("T")[0];

      const allEntries = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        allEntries.push(data);
        totalWords += data.wordCount || 0;
        if (data.completed) completedDays++;
      });

      // Calcular streaks
      allEntries.sort((a, b) => new Date(b.date) - new Date(a.date));

      for (let i = 0; i < allEntries.length; i++) {
        const entry = allEntries[i];
        const entryDate = new Date(entry.date);

        if (entry.completed) {
          if (!lastDate) {
            // Primeira entrada completada
            tempStreak = 1;

            // Verificar se é hoje ou ontem para current streak
            const daysDiff = Math.floor(
              (new Date(today) - entryDate) / (1000 * 60 * 60 * 24)
            );
            if (daysDiff <= 1) {
              currentStreak = 1;
            }
          } else {
            const daysDiff = Math.floor(
              (lastDate - entryDate) / (1000 * 60 * 60 * 24)
            );

            if (daysDiff === 1) {
              tempStreak++;
              if (i === 0 || (i === 1 && allEntries[0].date === today)) {
                currentStreak = tempStreak;
              }
            } else {
              longestStreak = Math.max(longestStreak, tempStreak);
              tempStreak = 1;
            }
          }

          lastDate = entryDate;
        }
      }

      longestStreak = Math.max(longestStreak, tempStreak);

      setStats({
        totalWords,
        totalDays: allEntries.length,
        completedDays,
        currentStreak,
        longestStreak,
        averageWords:
          allEntries.length > 0
            ? Math.round(totalWords / allEntries.length)
            : 0,
      });
    } catch (error) {
      console.error("Erro ao calcular estatísticas:", error);
    }
  };

  const getDaysInMonth = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];

    // Dias do mês anterior
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    // Dias do mês atual
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }

    return days;
  };

  const changeMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + direction);
    setCurrentDate(newDate);
  };

  const getDateString = (day) => {
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0");
    const dayStr = String(day).padStart(2, "0");
    return `${year}-${month}-${dayStr}`;
  };

  const getDayStatus = (day) => {
    if (!day) return null;
    const dateStr = getDateString(day);
    const entry = entries[dateStr];

    if (!entry) return "empty";
    if (entry.completed) return "completed";
    return "partial";
  };

  const handleDayClick = (day) => {
    if (!day) return;
    const dateStr = getDateString(day);
    const entry = entries[dateStr];

    if (entry) {
      setSelectedEntry({ ...entry, date: dateStr });
    } else {
      // Se não há entrada, navegar para escrever
      const today = new Date().toISOString().split("T")[0];
      if (dateStr === today) {
        navigate("/write");
      }
    }
  };

  const days = getDaysInMonth();
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card px-4 py-3 md:py-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-lg md:text-xl font-semibold">
            Calendário de Escrita
          </h1>
          <p className="text-sm text-muted-foreground">
            Acompanhe seu progresso diário
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4 md:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-lg border p-4 md:p-6">
              {/* Month Navigation */}
              <div className="flex items-center justify-between mb-6">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => changeMonth(-1)}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>

                <h2 className="text-lg md:text-xl font-semibold">
                  {monthNames[currentDate.getMonth()]}{" "}
                  {currentDate.getFullYear()}
                </h2>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => changeMonth(1)}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>

              {/* Week Days Header */}
              <div className="grid grid-cols-7 gap-1 md:gap-2 mb-2">
                {weekDays.map((day) => (
                  <div
                    key={day}
                    className="text-center text-xs md:text-sm font-medium text-muted-foreground py-2"
                  >
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-1 md:gap-2">
                {days.map((day, index) => {
                  const status = getDayStatus(day);
                  const dateStr = day ? getDateString(day) : null;
                  const isToday = dateStr === today;

                  return (
                    <div
                      key={index}
                      onClick={() => handleDayClick(day)}
                      className={`
                        aspect-square flex flex-col items-center justify-center rounded-lg
                        cursor-pointer transition-all relative
                        ${!day ? "invisible" : ""}
                        ${isToday ? "ring-2 ring-primary ring-offset-2" : ""}
                        ${
                          status === "completed"
                            ? "bg-green-100 dark:bg-green-900/20 hover:bg-green-200 dark:hover:bg-green-900/30"
                            : ""
                        }
                        ${
                          status === "partial"
                            ? "bg-yellow-100 dark:bg-yellow-900/20 hover:bg-yellow-200 dark:hover:bg-yellow-900/30"
                            : ""
                        }
                        ${
                          status === "empty" ? "bg-muted/50 hover:bg-muted" : ""
                        }
                      `}
                    >
                      {day && (
                        <>
                          <span
                            className={`text-sm md:text-base ${
                              isToday ? "font-bold" : ""
                            }`}
                          >
                            {day}
                          </span>
                          {status === "completed" && (
                            <div className="absolute bottom-1 text-xs">✓</div>
                          )}
                          {entries[dateStr]?.wordCount && (
                            <span className="text-[10px] md:text-xs text-muted-foreground mt-0.5">
                              {entries[dateStr].wordCount}
                            </span>
                          )}
                        </>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="flex items-center gap-4 mt-6 text-xs md:text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-100 dark:bg-green-900/20 rounded"></div>
                  <span className="text-muted-foreground">
                    Meta atingida (750+)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-yellow-100 dark:bg-yellow-900/20 rounded"></div>
                  <span className="text-muted-foreground">Escreveu algo</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Sidebar */}
          <div className="space-y-4">
            {/* Current Streak */}
            {stats.currentStreak > 0 && (
              <div className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-lg border p-4">
                <div className="flex items-center justify-between mb-2">
                  <Flame className="h-5 w-5 text-orange-600" />
                  <span className="text-2xl md:text-3xl font-bold text-orange-600">
                    {stats.currentStreak}
                  </span>
                </div>
                <p className="text-sm font-medium">Sequência atual</p>
                <p className="text-xs text-muted-foreground">
                  Continue escrevendo!
                </p>
              </div>
            )}

            {/* Statistics */}
            <div className="bg-card rounded-lg border p-4 space-y-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-muted-foreground" />
                <h3 className="font-semibold">Estatísticas</h3>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">
                    Total de palavras
                  </span>
                  <span className="font-medium">
                    {stats.totalWords.toLocaleString("pt-BR")}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">
                    Dias com escrita
                  </span>
                  <span className="font-medium">{stats.totalDays}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">
                    Metas cumpridas
                  </span>
                  <span className="font-medium">{stats.completedDays}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">
                    Maior sequência
                  </span>
                  <span className="font-medium">
                    {stats.longestStreak} dias
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">
                    Média de palavras
                  </span>
                  <span className="font-medium">{stats.averageWords}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">
                    Taxa de sucesso
                  </span>
                  <span className="font-medium">
                    {stats.totalDays > 0
                      ? Math.round(
                          (stats.completedDays / stats.totalDays) * 100
                        )
                      : 0}
                    %
                  </span>
                </div>
              </div>
            </div>

            {/* Selected Entry Preview */}
            {selectedEntry && (
              <div className="bg-card rounded-lg border p-4">
                <h3 className="font-semibold mb-2">
                  {new Date(
                    selectedEntry.date + "T12:00:00"
                  ).toLocaleDateString("pt-BR", {
                    day: "numeric",
                    month: "long",
                  })}
                </h3>
                <p className="text-sm text-muted-foreground mb-2">
                  {selectedEntry.wordCount} palavras
                </p>
                <p className="text-sm line-clamp-3">
                  {selectedEntry.content?.substring(0, 150)}...
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-2 w-full"
                  onClick={() =>
                    navigate(`/analysis?date=${selectedEntry.date}`)
                  }
                >
                  Ver análise completa
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
