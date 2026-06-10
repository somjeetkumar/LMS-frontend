










import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom"; // Added useNavigate
import QuizSheet from "./QuizSheet";
import api from "../../../services/api";

export default function QuizContainer() {
  const { ch_id } = useParams();
  const navigate = useNavigate(); // Navigation hook instance
  
  const [isExamStarted, setIsExamStarted] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [warnings, setWarnings] = useState(0);
  const [examSubmitted, setExamSubmitted] = useState(false);
  
  // New States for persistent verification and rich results UI
  const [loading, setLoading] = useState(true);
  const [apiResult, setApiResult] = useState(null);
  
  // Track course and subject IDs to navigate back dynamically if available from API
  const [courseContext, setCourseContext] = useState({ courseId: null, subjectId: null });
  
  const containerRef = useRef(null);
  const MAX_WARNINGS = 3;

  // Fetch initial test tracking status to keep data persistent on refresh
  useEffect(() => {
    const checkTestStatus = async () => {
      try {
        const res = await api.get(`study/chapter/${ch_id}/studentTestsubmitcheck/`);
        
        // Extract parent context if sent by backend metadata
        if (res.data?.course_id && res.data?.subject_id) {
          setCourseContext({
            courseId: res.data.course_id,
            subjectId: res.data.subject_id
          });
        }

        if (res.data && (res.data.status === "pass" || res.data.status === "fail")) {
          setApiResult(res.data);
          setExamSubmitted(true);
        }
      } catch (err) {
        console.error("Error checking existing quiz status:", err);
      } finally {
        setLoading(false);
      }
    };

    if (ch_id) {
      checkTestStatus();
    }
  }, [ch_id]);

  // Centralized Navigation Controller
  const handleBackToSubject = () => {
    // If fullscreen is active, drop it cleanly before popping layout context
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }

    // Fallback: If API did not provide contextual IDs, fallback natively via path history (-1)
    if (courseContext.courseId && courseContext.subjectId) {
      navigate(`/student/dashbord/myCourse/${courseContext.courseId}/subject/${courseContext.subjectId}`);
    } else {
      // Moves back one step safely to the Subject Details layout view
      navigate(-1);
    }
  };

  // 1. Force Fullscreen Request
  const startExam = async () => {
    try {
      if (containerRef.current.requestFullscreen) {
        await containerRef.current.requestFullscreen();
      } else if (containerRef.current.webkitRequestFullscreen) {
        await containerRef.current.webkitRequestFullscreen();
      }
      setIsExamStarted(true);
      setIsFullScreen(true);
    } catch (err) {
      alert("Please allow fullscreen mode to start the examination.");
    }
  };

  // 2. Handle Auto-Submission Logic
  const forceSubmitExam = () => {
    if (examSubmitted) return;
    
    // Package a fallback zeroed out structure if proctor kicked them out
    const emptyPayload = { autoSubmitted: true, tracking_warnings: warnings };
    handleFinalSubmit(emptyPayload);
  };

  // 3. Complete Security and Hardening Event Listeners
  useEffect(() => {
    if (!isExamStarted || examSubmitted) return;

    // Track Screen/Tab Changes (Blur Detection)
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setWarnings((prev) => {
          const nextWarning = prev + 1;
          if (nextWarning >= MAX_WARNINGS) {
            forceSubmitExam();
          } else {
            alert(`WARNING (${nextWarning}/${MAX_WARNINGS}): You are not allowed to leave the test page! Leaving again will auto-submit your exam.`);
          }
          return nextWarning;
        });
      }
    };

    // Track Fullscreen Exit Escapes
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setIsFullScreen(false);
        setWarnings((prev) => {
          const nextWarning = prev + 1;
          if (nextWarning >= MAX_WARNINGS) {
            forceSubmitExam();
          } else {
            alert(`WARNING (${nextWarning}/${MAX_WARNINGS}): Exiting Full-Screen is prohibited! Please click the 'Re-enter Full Screen' option to continue.`);
          }
          return nextWarning;
        });
      } else {
        setIsFullScreen(true);
      }
    };

    // Prevent Right-Click
    const preventContextMenu = (e) => e.preventDefault();

    // Prevent Copy, Paste, Cut
    const preventCopyPaste = (e) => e.preventDefault();

    // Block Tech Shortcuts (F12, Inspect Element, Source Code)
    const preventDeveloperTools = (e) => {
      if (
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && e.key === "I") ||
        (e.ctrlKey && e.shiftKey && e.key === "J") ||
        (e.ctrlKey && e.key === "u") ||
        (e.ctrlKey && e.key === "U")
      ) {
        e.preventDefault();
        alert("Developer tools are completely locked during this examination.");
      }
    };

    // Attach listeners strictly to window/document
    document.addEventListener("visibilitychange", handleVisibilityChange);
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange);
    document.addEventListener("contextmenu", preventContextMenu);
    document.addEventListener("copy", preventCopyPaste);
    document.addEventListener("paste", preventCopyPaste);
    document.addEventListener("cut", preventCopyPaste);
    window.addEventListener("keydown", preventDeveloperTools);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener("webkitfullscreenchange", handleFullscreenChange);
      document.removeEventListener("contextmenu", preventContextMenu);
      document.removeEventListener("copy", preventCopyPaste);
      document.removeEventListener("paste", preventCopyPaste);
      document.removeEventListener("cut", preventCopyPaste);
      window.removeEventListener("keydown", preventDeveloperTools);
    };
  }, [isExamStarted, examSubmitted, warnings]);

  // Re-enter Fullscreen Handler if window dropped
  const reEnterFullScreen = async () => {
    try {
      if (containerRef.current.requestFullscreen) {
        await containerRef.current.requestFullscreen();
      }
      setIsFullScreen(true);
    } catch (err) {
      console.error(err);
    }
  };

  // Collect final payload from child
  const handleFinalSubmit = async (submissionPayload) => {
    try {
      if (Object.keys(submissionPayload).length !== 0) {
        const res = await api.put(`study/chapter/${ch_id}/studentTestsubmitcheck/`, submissionPayload);
        
        // Store API response metrics to drive UI
        setApiResult(res.data);
      }
    } catch (err) {
      console.error("Submission failed: ", err);
    } finally {
      setExamSubmitted(true);
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    }
  };

  // Loading Shield layout block
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center justify-center p-6 select-none w-full">
      
      {/* 1. START PANEL */}
      {!isExamStarted && !examSubmitted && (
        <div className="max-w-md w-full bg-slate-800 p-8 rounded-xl border border-slate-700 text-center shadow-2xl space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Secure Exam Portal</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              This test operates under strict anti-cheat proctoring rules. Switching tabs, exiting full-screen, or trying shortcuts will result in an immediate fail.
            </p>
          </div>
          
          <div className="flex flex-col gap-3">
            <button 
              onClick={startExam}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 px-6 rounded-lg transition-colors shadow-lg cursor-pointer"
            >
              I Agree, Start Test
            </button>
            <button 
              onClick={handleBackToSubject}
              className="w-full bg-slate-700 hover:bg-slate-600 text-slate-300 font-medium py-2.5 px-6 rounded-lg transition-colors cursor-pointer text-sm"
            >
              Cancel & Go Back
            </button>
          </div>
        </div>
      )}

      {/* 2. SECURITY OVERLAY IF THEY EXIT FULLSCREEN */}
      {isExamStarted && !isFullScreen && !examSubmitted && (
        <div className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center z-50 text-center p-4">
          <h2 className="text-3xl font-extrabold text-rose-500 mb-2">SECURITY VIOLATION</h2>
          <p className="text-slate-300 max-w-sm mb-6">
            You exited full-screen mode! Return immediately or your sheet will be finalized with your current answers.
          </p>
          
          <div className="flex flex-col gap-3 w-full max-w-xs">
            <button 
              onClick={reEnterFullScreen}
              className="w-full bg-rose-600 hover:bg-rose-500 text-white font-bold py-3 px-8 rounded-lg animate-pulse cursor-pointer"
            >
              Re-enter Full Screen
            </button>
            <button 
              onClick={handleBackToSubject}
              className="w-full bg-slate-800 hover:bg-slate-700 text-rose-400 border border-rose-900/40 font-semibold py-2.5 px-6 rounded-lg transition-colors cursor-pointer text-sm"
            >
              Forfeit & Exit Test
            </button>
          </div>
        </div>
      )}

      {/* 3. ACTIVE QUIZ COMPONENT */}
      {isExamStarted && isFullScreen && !examSubmitted && (
        <div className="w-full max-w-4xl bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-2xl">
          {/* Header Monitoring Strip */}
          <div className="flex justify-between items-center border-b border-slate-700 pb-4 mb-6">
            <div className="flex items-center gap-3">
              <span className="text-xs bg-slate-700 px-3 py-1.5 rounded-full tracking-wider font-semibold text-slate-300 uppercase">
                Proctored Environment Active
              </span>
              <button 
                onClick={handleBackToSubject}
                className="text-xs bg-slate-900 hover:bg-slate-950 px-3 py-1.5 rounded-full border border-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                Exit Portal ✕
              </button>
            </div>
            <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${warnings > 0 ? "bg-rose-500/20 text-rose-400" : "bg-slate-700 text-slate-400"}`}>
              Warnings: {warnings} / {MAX_WARNINGS}
            </span>
          </div>

          <QuizSheet onTimeOutOrSubmit={handleFinalSubmit} />
        </div>
      )}

      {/* 4. DESIGNED POST-SUBMISSION RESULTS PREVIEW */}
      {examSubmitted && (
        <div className="max-w-xl w-full bg-slate-800 p-8 rounded-xl border border-slate-700 text-center shadow-2xl">
          
          {/* Top Pass/Fail Status Banner Decoration */}
          {apiResult?.status === "pass" ? (
            <>
              <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-bold border border-emerald-500/30">
                ✓
              </div>
              <h2 className="text-2xl font-bold text-emerald-400 mb-2">Assessment Cleared!</h2>
            </>
          ) : (
            <>
              <div className="w-16 h-16 bg-rose-500/20 text-rose-400 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-bold border border-rose-500/30">
                ✕
              </div>
              <h2 className="text-2xl font-bold text-rose-400 mb-2">Revision Needed</h2>
            </>
          )}

          {/* Dynamic Descriptive Feedback Message */}
          <p className="text-slate-300 text-sm mb-6 px-4 leading-relaxed">
            {apiResult?.message || "Your examination details have been registered into the tracking system logs successfully."}
          </p>
          
          {/* Summary Score Card Elements */}
          <div className="grid grid-cols-3 gap-3 bg-slate-900/60 p-4 rounded-xl border border-slate-700/50 mb-6 font-medium">
            <div className="text-center p-2 border-r border-slate-700/40">
              <span className="text-[10px] uppercase text-slate-500 block tracking-wider mb-1">Score Obtained</span>
              <span className="text-lg font-bold text-white font-mono">{apiResult?.score ?? 0}</span>
            </div>
            <div className="text-center p-2 border-r border-slate-700/40">
              <span className="text-[10px] uppercase text-slate-500 block tracking-wider mb-1">Total Questions</span>
              <span className="text-lg font-bold text-slate-400 font-mono">{apiResult?.total ?? 0}</span>
            </div>
            <div className="text-center p-2">
              <span className="text-[10px] uppercase text-slate-500 block tracking-wider mb-1">Percentage Achieved</span>
              <span className={`text-lg font-bold font-mono ${apiResult?.status === 'pass' ? 'text-emerald-400' : 'text-rose-400'}`}>
                {apiResult?.percentage ?? 0}%
              </span>
            </div>
          </div>

          <button 
            onClick={handleBackToSubject}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors shadow-md cursor-pointer text-sm mb-4"
          >
            Return to Dashboard Course View
          </button>

          <div className="text-xs text-slate-500 italic">
            Chapter code context token tracking identifier ref: #{ch_id}
          </div>
        </div>
      )}
    </div>
  );
}