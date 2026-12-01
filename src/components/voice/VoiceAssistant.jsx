import { useEffect, useRef, useState } from "react";
import "./VoiceAssistant.css";
import NeonOrb from "./NeonOrb/NeonOrb";
import { scrollBehavior } from "@utils/motion";

const STORAGE_KEY = "visitorName";
// Earlier versions kept these in localStorage, so the name survived forever and
// greeted the next person on a shared computer. They are cleared on load.
const LEGACY_LOCAL_KEYS = ["visitorName", "assistantIntroSkipped"];
const SECTION_DELAY = 450;
const EDGE_MARGIN = 16;
const KEYBOARD_STEP = 24;

const SUPPORTS_SPEECH =
  typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

// The visitor's name is remembered for this browser session only.
const sessionStore = {
  get(key) {
    try {
      return window.sessionStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      window.sessionStorage.setItem(key, value);
    } catch {
      // storage may be unavailable (private mode, blocked cookies)
    }
  },
};

const clearLegacyStorage = () => {
  try {
    LEGACY_LOCAL_KEYS.forEach((key) => window.localStorage.removeItem(key));
  } catch {
    // storage may be unavailable
  }
};

const TOUR_STEPS = [
  { id: "hero", line: "This is the hero section, a quick snapshot of Aditya's engineering focus." },
  { id: "about", line: "This section covers Aditya's backend journey into AI product engineering." },
  { id: "systems", line: "Here are the AI product projects built for practical business outcomes." },
  { id: "evolution", line: "This timeline highlights experience across enterprise and product teams." },
  { id: "stack", line: "This section presents the full skills stack across backend, AI, and architecture." },
  { id: "terminal", line: "Finally, the contact section is where you can connect directly." },
];

const ARROW_MOVES = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const clampToViewport = (element, x, y) => {
  if (!element) return { x, y };
  const { width, height } = element.getBoundingClientRect();
  return {
    x: clamp(x, EDGE_MARGIN, window.innerWidth - width - EDGE_MARGIN),
    y: clamp(y, EDGE_MARGIN, window.innerHeight - height - EDGE_MARGIN),
  };
};

const snapToNearestEdge = (element, position) => {
  if (!element) return position;
  const { width, height } = element.getBoundingClientRect();
  return {
    x: position.x + width / 2 < window.innerWidth / 2 ? EDGE_MARGIN : window.innerWidth - width - EDGE_MARGIN,
    y: clamp(position.y, EDGE_MARGIN, window.innerHeight - height - EDGE_MARGIN),
  };
};

const getTimeGreeting = () => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 17) return "Good afternoon";
  return "Good evening";
};

const getPersonalGreeting = (visitorName) => (visitorName ? `${getTimeGreeting()}, ${visitorName}` : "Hi there");

const buildIntroScript = (visitorName) => `${getTimeGreeting()}, ${visitorName}.
Thank you for choosing Aditya's AI Assistant.

Let me take you through Aditya's journey - from Civil Engineer, to Software Developer, and now an AI Engineer building intelligent systems.

Let's get started.`;

const scrollToSection = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
};

const VoiceAssistant = () => {
  const [savedName, setSavedName] = useState(() => sessionStore.get(STORAGE_KEY) || "");
  const [name, setName] = useState(() => sessionStore.get(STORAGE_KEY) || "");
  // The name popup only opens when the visitor asks for the tour.
  const [isOpen, setIsOpen] = useState(false);
  const [assistantState, setAssistantState] = useState("idle");
  const [isTourRunning, setIsTourRunning] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState(null);

  const bubbleRef = useRef(null);
  const dragMetaRef = useRef({ startX: 0, startY: 0, originX: 0, originY: 0 });
  const dragPointerIdRef = useRef(null);
  const dragRafRef = useRef(0);
  const dragNextRef = useRef({ x: 0, y: 0 });
  const tourStoppedRef = useRef(false);
  const tourTimeoutRef = useRef(null);

  useEffect(() => {
    clearLegacyStorage();
  }, []);

  const wait = (ms) =>
    new Promise((resolve) => {
      tourTimeoutRef.current = window.setTimeout(resolve, ms);
    });

  const speakLine = (text) =>
    new Promise((resolve) => {
      if (!SUPPORTS_SPEECH) {
        resolve();
        return;
      }

      const synth = window.speechSynthesis;
      if (synth.paused) {
        synth.resume();
      }
      const utterance = new window.SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      utterance.rate = 0.95;
      utterance.pitch = 1;
      utterance.onend = resolve;
      utterance.onerror = (event) => {
        console.warn("[voice-assistant] speech synthesis error:", event?.error || event);
        resolve();
      };

      setAssistantState("speaking");
      synth.speak(utterance);
    });

  const stopTour = () => {
    tourStoppedRef.current = true;
    window.clearTimeout(tourTimeoutRef.current);
    if (SUPPORTS_SPEECH) {
      window.speechSynthesis.cancel();
    }
    setIsTourRunning(false);
    setAssistantState("idle");
  };

  const runTour = async (visitorName) => {
    if (!visitorName) return;
    tourStoppedRef.current = false;
    setIsTourRunning(true);

    if (SUPPORTS_SPEECH) {
      window.speechSynthesis.cancel();
    }

    await speakLine(buildIntroScript(visitorName));
    if (tourStoppedRef.current) return;

    for (const step of TOUR_STEPS) {
      scrollToSection(step.id);
      await wait(SECTION_DELAY);
      if (tourStoppedRef.current) return;
      await speakLine(step.line);
      if (tourStoppedRef.current) return;
    }

    setAssistantState("idle");
    setIsTourRunning(false);
  };

  const openPopup = () => {
    stopTour();
    setName(savedName);
    setAssistantState("thinking");
    setIsOpen(true);
  };

  const closePopup = () => {
    setAssistantState("idle");
    setIsOpen(false);
  };

  const handleStartTour = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName || isTourRunning) return;

    if (SUPPORTS_SPEECH) {
      // Prime TTS inside the click gesture to satisfy browser autoplay policies.
      window.speechSynthesis.cancel();
      window.speechSynthesis.resume();
      window.speechSynthesis.getVoices();
    }

    sessionStore.set(STORAGE_KEY, trimmedName);
    setSavedName(trimmedName);
    setIsOpen(false);
    runTour(trimmedName);
  };

  // ─── Dragging ──────────────────────────────────────────────────────────────
  const onDragStart = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const bubble = bubbleRef.current;
    if (!bubble) return;

    const rect = bubble.getBoundingClientRect();
    const initial = position || { x: rect.left, y: rect.top };

    dragMetaRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      originX: initial.x,
      originY: initial.y,
    };
    dragNextRef.current = initial;

    setPosition(initial);
    setIsDragging(true);
    dragPointerIdRef.current = event.pointerId;
    event.currentTarget?.setPointerCapture?.(event.pointerId);
    event.preventDefault();
  };

  // Arrow keys move the widget (Shift for bigger steps).
  const onDragHandleKeyDown = (event) => {
    const move = ARROW_MOVES[event.key];
    if (!move) return;
    event.preventDefault();

    const bubble = bubbleRef.current;
    if (!bubble) return;
    const rect = bubble.getBoundingClientRect();
    const current = position || { x: rect.left, y: rect.top };
    const step = event.shiftKey ? KEYBOARD_STEP * 4 : KEYBOARD_STEP;
    setPosition(clampToViewport(bubble, current.x + move[0] * step, current.y + move[1] * step));
  };

  useEffect(() => {
    if (!isDragging) return undefined;

    const onPointerMove = (event) => {
      if (dragPointerIdRef.current !== null && event.pointerId !== dragPointerIdRef.current) {
        return;
      }
      const { startX, startY, originX, originY } = dragMetaRef.current;
      dragNextRef.current = clampToViewport(
        bubbleRef.current,
        originX + (event.clientX - startX),
        originY + (event.clientY - startY)
      );

      if (dragRafRef.current) return;
      dragRafRef.current = window.requestAnimationFrame(() => {
        setPosition(dragNextRef.current);
        dragRafRef.current = 0;
      });
    };

    const onPointerUp = (event) => {
      if (dragPointerIdRef.current !== null && event.pointerId !== dragPointerIdRef.current) {
        return;
      }
      dragPointerIdRef.current = null;
      setIsDragging(false);
      setPosition(snapToNearestEdge(bubbleRef.current, dragNextRef.current));
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      if (dragRafRef.current) {
        window.cancelAnimationFrame(dragRafRef.current);
        dragRafRef.current = 0;
      }
    };
  }, [isDragging]);

  // Keep the bubble on screen when the window is resized.
  useEffect(() => {
    const onResize = () => {
      setPosition((prev) => (prev ? clampToViewport(bubbleRef.current, prev.x, prev.y) : prev));
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Briefly show the "thinking" orb when the popup opens.
  useEffect(() => {
    if (!isOpen || assistantState !== "thinking") return undefined;
    const timer = window.setTimeout(() => setAssistantState("idle"), 1100);
    return () => window.clearTimeout(timer);
  }, [assistantState, isOpen]);

  // Escape closes the popup.
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setAssistantState("idle");
      setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  // Stop any speech and pending tour step when the widget unmounts.
  useEffect(() => {
    const timeoutRef = tourTimeoutRef;
    return () => {
      window.clearTimeout(timeoutRef.current);
      if (SUPPORTS_SPEECH) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Anchored to the bottom-right corner by CSS until the visitor moves it, so
  // the start position never depends on the window size at load time.
  const floatingStyle = position
    ? {
        left: 0,
        top: 0,
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
      }
    : { right: EDGE_MARGIN, bottom: EDGE_MARGIN };

  if (isOpen) {
    return (
      <div className="voice-assistant-overlay" role="dialog" aria-modal="true" aria-labelledby="voice-assistant-title">
        <div className="voice-assistant-popup">
          <div className="flex items-center justify-center">
            <NeonOrb size="large" state={assistantState} />
          </div>
          <div className="text-center">
            <p className="voice-assistant-label">AI Assistant</p>
            <h2 id="voice-assistant-title" className="voice-assistant-title">
              What should I call you?
            </h2>
          </div>

          <form onSubmit={handleStartTour} className="voice-assistant-form">
            <label htmlFor="voice-assistant-name" className="sr-only">
              Your name
            </label>
            <input
              id="voice-assistant-name"
              type="text"
              className="voice-assistant-input"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter your name"
              autoComplete="given-name"
              autoFocus
            />

            <div className="voice-assistant-actions">
              <button type="submit" className="voice-assistant-btn voice-assistant-btn-primary">
                Start Tour
              </button>
              <button type="button" className="voice-assistant-btn voice-assistant-btn-secondary" onClick={closePopup}>
                Not now
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  let primaryAction;
  if (isTourRunning) {
    primaryAction = { label: "Stop Tour", onClick: stopTour };
  } else if (savedName) {
    primaryAction = { label: "Replay Tour", onClick: () => runTour(savedName) };
  } else {
    primaryAction = { label: "Take the tour", onClick: openPopup };
  }

  return (
    <div
      className={`voice-assistant-bubble-container ${isDragging ? "voice-assistant-bubble-container-dragging" : ""}`}
      style={floatingStyle}
      ref={bubbleRef}
    >
      <div className="voice-assistant-bubble">
        <div
          className="voice-assistant-drag-handle"
          onPointerDown={onDragStart}
          onKeyDown={onDragHandleKeyDown}
          role="button"
          tabIndex={0}
          aria-label="Move assistant widget: drag it, or use the arrow keys"
        >
          <p className="voice-assistant-bubble-text">{getPersonalGreeting(savedName)}</p>
          <p className="voice-assistant-drag-label" aria-hidden="true">
            Drag
          </p>
        </div>

        <div className="voice-assistant-bubble-rings voice-assistant-interactive" onPointerDown={onDragStart}>
          <NeonOrb size="tiny" state={assistantState} />
        </div>

        <div className="voice-assistant-bubble-actions voice-assistant-interactive">
          <button type="button" className="voice-assistant-bubble-btn" onClick={primaryAction.onClick}>
            {primaryAction.label}
          </button>
          {savedName ? (
            <button type="button" className="voice-assistant-bubble-btn voice-assistant-bubble-link" onClick={openPopup}>
              Change Name
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default VoiceAssistant;
