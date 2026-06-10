



import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import api from "../../../services/api";

// --- ISOLATED TIMER SUB-COMPONENT ---
// This handles its own state updates internally every second,
// stopping the main QuizSheet from re-rendering.
function QuizTimer({ initialMinutes, onTimeOut }) {
  const [timeLeft, setTimeLeft] = useState(initialMinutes * 60);

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeOut(); // Auto-submits when time expires
      return;
    }

    const timerId = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeLeft, onTimeOut]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div
      className={`flex items-center gap-1.5 px-3 py-1 rounded-md font-mono text-sm font-bold ${
        timeLeft < 60
          ? "bg-rose-500/10 text-rose-400 animate-pulse border border-rose-500/20"
          : "bg-slate-900 text-indigo-400 border border-slate-700/60"
      }`}
    >
      <span className="text-[11px] font-sans font-medium text-slate-400">
        Time Remaining:
      </span>
      {formatTime(timeLeft)}
    </div>
  );
}

// --- MAIN QUIZ SHEET COMPONENT ---
export default function QuizSheet({ onTimeOutOrSubmit }) {
  const { ch_id } = useParams();
  const [QUESTION_BANK, setQUESTION_BANK] = useState([]);
  const [loading, setLoading] = useState(true);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  const factQuestion = async () => {
    try {
      console.log('test question req - go');
      
      const res = await api.get(`/study/chapter/${ch_id}/studentTest/`);
      console.log('test question res - come - - ', res.data?.question);
      setQUESTION_BANK(res.data.question || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (ch_id) {
      factQuestion();
    }
  }, [ch_id]);

  if (loading) {
    return <div className="text-slate-400 text-sm p-4">question loading...</div>;
  }

  // --- UPDATED: HANDLES "QUESTION NOT FOUND" WITH EXIT BUTTON ---
  if (!QUESTION_BANK || !QUESTION_BANK.length) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center bg-slate-900 border border-slate-800 rounded-xl max-w-md mx-auto my-10 space-y-4">
        <p className="text-slate-300 font-medium text-base">
          No questions found for this test.
        </p>
        <button
          onClick={() => onTimeOutOrSubmit({})}
          className="px-5 py-2 rounded-lg text-sm font-semibold bg-slate-700 hover:bg-slate-600 text-slate-200 transition-colors cursor-pointer"
        >
          Exit Test
        </button>
      </div>
    );
  }

  const currentItem = QUESTION_BANK[currentIndex];

  const handleOptionSelect = (optionIndex) => {
    setAnswers((prev) => ({
      ...prev,
      [currentItem.id]: optionIndex,
    }));
  };

  const handleNext = () => {
    if (currentIndex < QUESTION_BANK.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const submitQuiz = () => {
    const completePayload = {};
    QUESTION_BANK.forEach((q) => {
      completePayload[q.id] =
        answers[q.id] !== undefined ? answers[q.id] : null;
    });

    onTimeOutOrSubmit(completePayload);
  };

  const handleLeaveTest = () => {
    const confirmLeave = window.confirm(
      "Are you sure you want to leave the test? Leaving now will automatically grade your submitted responses up to this point.",
    );
    if (confirmLeave) {
      submitQuiz();
    }
  };

  return (
    <div>
      {/* Top Meta Strip: Questions Track and Live Timer Status */}
      <div className="flex justify-between items-center mb-3">
        <div className="text-xs font-semibold text-slate-400 tracking-wider">
          QUESTION {currentIndex + 1} OF {QUESTION_BANK.length}
        </div>

        {/* Using the extracted sub-component to isolate timer re-renders */}
        <QuizTimer initialMinutes={10} onTimeOut={submitQuiz} />
      </div>

      {/* Step Counter Progress Bar */}
      <div className="w-full bg-slate-700 h-2 rounded-full mb-6 overflow-hidden">
        <div
          className="bg-indigo-500 h-full transition-all duration-300"
          style={{
            width: `${((currentIndex + 1) / QUESTION_BANK.length) * 100}%`,
          }}
        />
      </div>

      {/* Main Question Text */}
      <h3 className="text-xl font-medium text-white mb-6 leading-snug">
        {currentItem?.question}
      </h3>

      {/* Radio Option Mapping Block */}
      <div className="space-y-3 mb-8">
        {currentItem?.options?.map((option, idx) => {
          const isSelected = answers[currentItem.id] === idx;
          return (
            <label
              key={idx}
              className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                isSelected
                  ? "bg-indigo-600/20 border-indigo-500 text-white shadow-md shadow-indigo-500/5"
                  : "bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-700/40 hover:border-slate-600"
              }`}
            >
              <input
                type="radio"
                name={`question-${currentItem.id}`}
                checked={isSelected}
                onChange={() => handleOptionSelect(idx)}
                className="w-4 h-4 text-indigo-600 focus:ring-0 accent-indigo-500 bg-slate-800 border-slate-600"
              />
              <span className="text-sm font-medium">{option}</span>
            </label>
          );
        })}
      </div>

      {/* Footer System Navigation Control Strip */}
      <div className="flex justify-between items-center pt-4 border-t border-slate-700 gap-3">
        <div className="flex gap-2">
          <button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className="px-4 py-2.5 rounded-lg text-sm font-semibold bg-slate-700 hover:bg-slate-600 disabled:opacity-40 text-slate-200 transition-colors cursor-pointer"
          >
            Previous
          </button>

          {currentIndex === QUESTION_BANK.length - 1 ? (
            <button
              onClick={submitQuiz}
              className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors shadow-lg shadow-indigo-600/20 cursor-pointer"
            >
              Submit Test
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-slate-700 hover:bg-slate-600 text-slate-200 transition-colors cursor-pointer"
            >
              Next Question
            </button>
          )}
        </div>

        {/* Feature 2: Leave Test Action Node */}
        <button
          onClick={handleLeaveTest}
          className="px-4 py-2.5 rounded-lg text-sm font-semibold border border-rose-500/30 text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
        >
          Leave Test
        </button>
      </div>
    </div>
  );
}