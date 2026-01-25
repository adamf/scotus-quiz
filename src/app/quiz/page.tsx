"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Case, Answer } from "@/lib/types";
import {
  selectRandomCases,
  saveQuizState,
  loadQuizState,
  clearQuizState,
  restoreCasesFromIds,
  StoredQuizState,
} from "@/lib/quiz";
import casesData from "@/data/cases.json";
import ProgressBar from "@/components/ProgressBar";
import CaseCard from "@/components/CaseCard";

const TOTAL_QUESTIONS = 20;
const allCases = casesData as Case[];

function getInitialState(): {
  cases: Case[];
  currentQuestion: number;
  answers: Answer[];
  showResume: boolean;
  savedState: StoredQuizState | null;
} {
  if (typeof window === "undefined") {
    return {
      cases: [],
      currentQuestion: 0,
      answers: [],
      showResume: false,
      savedState: null,
    };
  }

  const stored = loadQuizState();
  if (stored && stored.answers.length < TOTAL_QUESTIONS) {
    return {
      cases: [],
      currentQuestion: 0,
      answers: [],
      showResume: true,
      savedState: stored,
    };
  }

  clearQuizState();
  const selected = selectRandomCases(allCases, TOTAL_QUESTIONS);
  return {
    cases: selected,
    currentQuestion: 0,
    answers: [],
    showResume: false,
    savedState: null,
  };
}

export default function QuizPage() {
  const router = useRouter();
  const [state, setState] = useState(getInitialState);

  const { cases, currentQuestion, answers, showResume, savedState } = state;

  const startNewQuiz = useCallback(() => {
    clearQuizState();
    const selected = selectRandomCases(allCases, TOTAL_QUESTIONS);
    setState({
      cases: selected,
      currentQuestion: 0,
      answers: [],
      showResume: false,
      savedState: null,
    });
  }, []);

  const resumeQuiz = useCallback(() => {
    if (!savedState) return;

    const restoredCases = restoreCasesFromIds(savedState.caseIds, allCases);
    if (restoredCases) {
      setState({
        cases: restoredCases,
        currentQuestion: savedState.currentQuestion,
        answers: savedState.answers,
        showResume: false,
        savedState: null,
      });
    } else {
      clearQuizState();
      const selected = selectRandomCases(allCases, TOTAL_QUESTIONS);
      setState({
        cases: selected,
        currentQuestion: 0,
        answers: [],
        showResume: false,
        savedState: null,
      });
    }
  }, [savedState]);

  const handleChoice = useCallback(
    (choice: "petitioner" | "respondent") => {
      const currentCase = cases[currentQuestion];
      const newAnswer: Answer = {
        caseId: currentCase.id,
        userChoice: choice,
      };

      const newAnswers = [...answers, newAnswer];

      if (currentQuestion + 1 >= TOTAL_QUESTIONS) {
        if (typeof window !== "undefined") {
          sessionStorage.setItem(
            "quiz-results",
            JSON.stringify({
              cases,
              answers: newAnswers,
            })
          );
        }
        clearQuizState();
        router.push("/results");
      } else {
        const nextQuestion = currentQuestion + 1;
        saveQuizState(nextQuestion, newAnswers, cases);
        setState((prev) => ({
          ...prev,
          currentQuestion: nextQuestion,
          answers: newAnswers,
        }));
      }
    },
    [cases, currentQuestion, answers, router]
  );

  if (showResume && savedState) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 dark:bg-slate-900">
        <div className="max-w-md text-center">
          <h1 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">
            Welcome Back
          </h1>
          <p className="mb-8 text-slate-600 dark:text-slate-400">
            You have an incomplete quiz with {savedState.answers.length} of{" "}
            {TOTAL_QUESTIONS} questions answered. Would you like to continue?
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <button
              onClick={resumeQuiz}
              className="rounded-lg bg-blue-600 px-8 py-3 font-medium text-white transition-colors hover:bg-blue-700"
            >
              Continue Quiz
            </button>
            <button
              onClick={startNewQuiz}
              className="rounded-lg border border-slate-300 px-8 py-3 font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Start Over
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cases.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-900">
        <div className="text-lg text-slate-600 dark:text-slate-400">
          Loading cases...
        </div>
      </div>
    );
  }

  const currentCase = cases[currentQuestion];

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 dark:bg-slate-900">
      <div className="mx-auto max-w-4xl">
        <div className="mb-4 flex items-center justify-between">
          <Link
            href="/"
            className="text-sm text-slate-500 transition-colors hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
          >
            &larr; Exit Quiz
          </Link>
          <button
            onClick={startNewQuiz}
            className="text-sm text-slate-500 transition-colors hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
          >
            Restart
          </button>
        </div>

        <div className="mb-8">
          <ProgressBar current={currentQuestion + 1} total={TOTAL_QUESTIONS} />
        </div>

        <CaseCard caseData={currentCase} onChoose={handleChoice} />
      </div>
    </div>
  );
}
