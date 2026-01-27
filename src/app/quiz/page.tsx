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
import { enrichCasesWithJusticeVotes } from "@/lib/justices";
import ProgressBar from "@/components/ProgressBar";
import CaseCard from "@/components/CaseCard";
import AnswerFeedback from "@/components/AnswerFeedback";
import QuizStats from "@/components/QuizStats";

const TOTAL_QUESTIONS = 20;
const allCases = enrichCasesWithJusticeVotes(casesData as Case[]);

interface QuizPageState {
  cases: Case[];
  currentQuestion: number;
  answers: Answer[];
  showResume: boolean;
  savedState: StoredQuizState | null;
  showFeedback: boolean;
  lastAnswer: { caseData: Case; userChoice: "petitioner" | "respondent" } | null;
}

function getInitialState(): QuizPageState {
  if (typeof window === "undefined") {
    return {
      cases: [],
      currentQuestion: 0,
      answers: [],
      showResume: false,
      savedState: null,
      showFeedback: false,
      lastAnswer: null,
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
      showFeedback: false,
      lastAnswer: null,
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
    showFeedback: false,
    lastAnswer: null,
  };
}

export default function QuizPage() {
  const router = useRouter();
  const [state, setState] = useState(getInitialState);

  const {
    cases,
    currentQuestion,
    answers,
    showResume,
    savedState,
    showFeedback,
    lastAnswer,
  } = state;

  const startNewQuiz = useCallback(() => {
    clearQuizState();
    const selected = selectRandomCases(allCases, TOTAL_QUESTIONS);
    setState({
      cases: selected,
      currentQuestion: 0,
      answers: [],
      showResume: false,
      savedState: null,
      showFeedback: false,
      lastAnswer: null,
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
        showFeedback: false,
        lastAnswer: null,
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
        showFeedback: false,
        lastAnswer: null,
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

      // Save state and show feedback
      if (currentQuestion + 1 >= TOTAL_QUESTIONS) {
        // Last question - save results for results page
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
      } else {
        // Save progress for next question
        saveQuizState(currentQuestion + 1, newAnswers, cases);
      }

      // Show feedback before moving to next question or results
      setState((prev) => ({
        ...prev,
        answers: newAnswers,
        showFeedback: true,
        lastAnswer: { caseData: currentCase, userChoice: choice },
      }));
    },
    [cases, currentQuestion, answers]
  );

  const handleContinue = useCallback(() => {
    if (currentQuestion + 1 >= TOTAL_QUESTIONS) {
      router.push("/results");
    } else {
      setState((prev) => ({
        ...prev,
        currentQuestion: prev.currentQuestion + 1,
        showFeedback: false,
        lastAnswer: null,
      }));
    }
  }, [currentQuestion, router]);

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

        <div className="mb-4">
          <ProgressBar
            current={showFeedback ? currentQuestion + 1 : currentQuestion + 1}
            total={TOTAL_QUESTIONS}
          />
        </div>

        {answers.length > 0 && (
          <div className="mb-6">
            <QuizStats cases={cases} answers={answers} />
          </div>
        )}

        <div className="flex justify-center">
          {showFeedback && lastAnswer ? (
            <AnswerFeedback
              caseData={lastAnswer.caseData}
              userChoice={lastAnswer.userChoice}
              onContinue={handleContinue}
            />
          ) : (
            <CaseCard caseData={currentCase} onChoose={handleChoice} />
          )}
        </div>
      </div>
    </div>
  );
}
