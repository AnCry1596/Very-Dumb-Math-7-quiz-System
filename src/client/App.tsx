import React, { useEffect, useState } from "react";
import type {
  AttemptResult,
  QuizSessionPayload,
  SubmitAnswerInput,
  TopicKey
} from "../shared/types";
import { AdminPage } from "./components/AdminPage";
import { QuizResult } from "./components/QuizResult";
import { QuizSession } from "./components/QuizSession";
import { StudentHome } from "./components/StudentHome";
import { TheoryDrawer } from "./components/TheoryDrawer";
import { TheoryPage } from "./components/TheoryPage";
import { TopNav, type AppRoute } from "./components/TopNav";
import { api } from "./lib/api";

function resolveRoute(pathname: string): AppRoute {
  if (pathname.startsWith("/admin")) return "admin";
  if (pathname.startsWith("/ly-thuyet") || pathname.startsWith("/theory")) return "theory";
  return "home";
}

export const App: React.FC = () => {
  const [route, setRoute] = useState<AppRoute>(() => resolveRoute(window.location.pathname));
  const [studentName, setStudentName] = useState<string>(() => {
    try {
      return localStorage.getItem("math7_student_name") ?? "";
    } catch {
      return "";
    }
  });

  const [activeSession, setActiveSession] = useState<QuizSessionPayload | null>(null);
  const [activeResult, setActiveResult] = useState<AttemptResult | null>(null);

  const [startingQuiz, setStartingQuiz] = useState(false);
  const [startError, setStartError] = useState<string | null>(null);
  const [submittingQuiz, setSubmittingQuiz] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTopic, setDrawerTopic] = useState<TopicKey | undefined>(undefined);

  useEffect(() => {
    const onPop = () => {
      setRoute(resolveRoute(window.location.pathname));
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = (path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, "", path);
    }
    const next = resolveRoute(path);
    setRoute(next);
    if (next !== "home") {
      setActiveSession(null);
      setActiveResult(null);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const handleNameChange = (name: string) => {
    setStudentName(name);
    try {
      localStorage.setItem("math7_student_name", name);
    } catch {
      /* ignore */
    }
  };

  const [lastDisableTheory, setLastDisableTheory] = useState(false);

  const handleStartQuiz = async (name: string, disableTheory = false) => {
    setStartingQuiz(true);
    setStartError(null);
    setSubmitError(null);
    try {
      const session = await api.generateQuiz(name, disableTheory);
      handleNameChange(name);
      setLastDisableTheory(disableTheory);
      if (!session.allow_theory_during_quiz) {
        setDrawerOpen(false);
      }
      setActiveResult(null);
      setActiveSession(session);
      setRoute("home");
      if (window.location.pathname !== "/") {
        window.history.pushState({}, "", "/");
      }
      window.scrollTo({ top: 0, behavior: "auto" });
    } catch (err) {
      setStartError(err instanceof Error ? err.message : "Không thể tạo đề thi lúc này.");
    } finally {
      setStartingQuiz(false);
    }
  };

  const handleSubmitQuiz = async (answers: SubmitAnswerInput[], durationSeconds: number) => {
    if (!activeSession) return;
    setSubmittingQuiz(true);
    setSubmitError(null);
    try {
      const graded = await api.submitQuiz({
        student_name: activeSession.student_name,
        started_at: activeSession.started_at,
        duration_seconds: durationSeconds,
        answers
      });
      setActiveSession(null);
      setActiveResult(graded);
      window.scrollTo({ top: 0, behavior: "auto" });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Nộp bài thất bại, con hãy thử lại.");
    } finally {
      setSubmittingQuiz(false);
    }
  };

  const handleReviewAttempt = async (attemptId: string) => {
    try {
      const detail = await api.getAttemptById(attemptId);
      setActiveSession(null);
      setActiveResult(detail);
      setRoute("home");
      if (window.location.pathname !== "/") {
        window.history.pushState({}, "", "/");
      }
      window.scrollTo({ top: 0, behavior: "auto" });
    } catch {
      /* ignore */
    }
  };

  const openTheoryDrawer = (topic?: TopicKey) => {
    setDrawerTopic(topic);
    setDrawerOpen(true);
  };

  return (
    <div className="app-shell">
      <TopNav
        route={route}
        onNavigate={navigate}
        inActiveQuiz={Boolean(activeSession)}
        lockTheoryNav={Boolean(activeSession && activeSession.allow_theory_during_quiz === false)}
      />

      {route === "home" && activeSession ? (
        <QuizSession
          session={activeSession}
          onSubmit={handleSubmitQuiz}
          submitting={submittingQuiz}
          submitError={submitError}
          onOpenTheoryDrawer={openTheoryDrawer}
        />
      ) : route === "home" && activeResult ? (
        <QuizResult
          result={activeResult}
          starting={startingQuiz}
          onStartNewQuiz={() => void handleStartQuiz(activeResult.student_name, lastDisableTheory)}
          onBackHome={() => {
            setActiveResult(null);
            window.scrollTo({ top: 0, behavior: "auto" });
          }}
          onOpenTheoryDrawer={openTheoryDrawer}
        />
      ) : route === "home" ? (
        <StudentHome
          studentName={studentName}
          onStudentNameChange={handleNameChange}
          onStartQuiz={handleStartQuiz}
          starting={startingQuiz}
          startError={startError}
          onOpenTheory={() => navigate("/ly-thuyet")}
          onReviewAttempt={(id) => void handleReviewAttempt(id)}
        />
      ) : route === "theory" ? (
        <TheoryPage onBackToPractice={() => navigate("/")} />
      ) : (
        <AdminPage onReviewAttempt={(id) => void handleReviewAttempt(id)} />
      )}

      <footer className="app-footer">
        <div className="container app-footer__inner">
          <span>Luyện đề Toán 7 THCS Việt Nam (GDPT 2018, 2024–2027)</span>
          <span className="mono">math7.annnekkk.com</span>
        </div>
      </footer>

      <TheoryDrawer
        open={drawerOpen}
        initialTopic={drawerTopic}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
};
