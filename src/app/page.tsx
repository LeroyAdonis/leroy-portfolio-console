"use client";

import { useState, useEffect, useRef } from "react";

type Screen = "title" | "about" | "projects" | "skills" | "contact";

const projects = [
  {
    title: "NoZar",
    subtitle: "BARTER MARKETPLACE",
    desc: "SA trade platform w/ AI negotiation & mobile app",
    tech: ["NEXT.JS", "RN", "PYSTACK", "AI"],
    color: "#8bac0f",
  },
  {
    title: "KitFix 2.0",
    subtitle: "JERSEY REPAIR PWA",
    desc: "AI damage assessment + 7-stage pipeline",
    tech: ["NEXT 16", "PWA", "POLAR", "AI"],
    color: "#306230",
  },
  {
    title: "Aliento",
    subtitle: "MEDICAL PLATFORM",
    desc: "CMS + booking + payments for Dr. Gaila",
    tech: ["SANITY", "CAL", "PYFAST"],
    color: "#8bac0f",
  },
  {
    title: "Mission Ctrl",
    subtitle: "RETRO DASHBOARD",
    desc: "Retro-futuristic command center UI",
    tech: ["HTML", "CSS", "JS"],
    color: "#306230",
  },
  {
    title: "Loan Comparer",
    subtitle: "SA FINTECH",
    desc: "Compare SA loan options & rates",
    tech: ["NEXT.JS", "TS"],
    color: "#8bac0f",
  },
  {
    title: "Invoice ZAR",
    subtitle: "SA INVOICING",
    desc: "VAT-compliant invoicing tool",
    tech: ["NEXT.JS", "PDF"],
    color: "#306230",
  },
];

const skills = [
  "NEXT.JS 16",
  "REACT 19",
  "TYPESCRIPT",
  "TAILWIND 4",
  "REACT NATIVE",
  "EXPO",
  "DRIZZLE ORM",
  "POSTGRESQL",
  "PAYSTACK",
  "PAYFAST",
  "NVIDIA NIM",
  "AI AGENTS",
  "PWA",
  "DOCKER",
  "VERCEL",
  "GIT",
];

export default function Home() {
  const [screen, setScreen] = useState<Screen>("title");
  const [booted, setBooted] = useState(false);
  const [bootText, setBootText] = useState("");
  const [powerOn, setPowerOn] = useState(false);
  const [selectedProject, setSelectedProject] = useState(0);
  const [selectedSkill, setSelectedSkill] = useState(0);
  const [cartridgeSlot, setCartridgeSlot] = useState<string | null>(null);
  const screenRef = useRef<HTMLDivElement>(null);

  // Boot sequence
  useEffect(() => {
    const bootMsg = "LERØY CONSOLE v1.0";
    let i = 0;
    const interval = setInterval(() => {
      if (i < bootMsg.length) {
        setBootText(bootMsg.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => setBooted(true), 500);
      }
    }, 80);
    return () => clearInterval(interval);
  }, []);

  // Power toggle
  const togglePower = () => {
    if (powerOn) {
      setPowerOn(false);
      setScreen("title");
      setTimeout(() => setPowerOn(true), 300);
    } else {
      setPowerOn(true);
    }
  };

  // D-pad navigation within screens
  const handleDpadUp = () => {
    if (screen === "projects") {
      setSelectedProject((p) => Math.max(0, p - 1));
    }
    if (screen === "skills") {
      setSelectedSkill((s) => Math.max(0, s - 1));
    }
  };

  const handleDpadDown = () => {
    if (screen === "projects") {
      setSelectedProject((p) => Math.min(projects.length - 1, p + 1));
    }
    if (screen === "skills") {
      setSelectedSkill((s) => Math.min(skills.length - 1, s + 1));
    }
  };

  const handleDpadLeft = () => {
    if (screen === "projects") {
      setScreen("about");
    } else if (screen === "skills") {
      setScreen("projects");
    } else if (screen === "contact") {
      setScreen("skills");
    }
  };

  const handleDpadRight = () => {
    if (screen === "about") {
      setScreen("projects");
    } else if (screen === "projects") {
      setScreen("skills");
    } else if (screen === "skills") {
      setScreen("contact");
    }
  };

  // A button = select / confirm
  const handleAButton = () => {
    if (screen === "title") {
      setScreen("about");
    }
  };

  // B button = back
  const handleBButton = () => {
    if (screen === "about") setScreen("title");
    else if (screen === "projects") setScreen("about");
    else if (screen === "skills") setScreen("projects");
    else if (screen === "contact") setScreen("skills");
  };

  // Keyboard support
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!powerOn) return;
      switch (e.key) {
        case "ArrowUp":
          handleDpadUp();
          break;
        case "ArrowDown":
          handleDpadDown();
          break;
        case "ArrowLeft":
          handleDpadLeft();
          break;
        case "ArrowRight":
          handleDpadRight();
          break;
        case "Enter":
        case "z":
        case "Z":
          handleAButton();
          break;
        case "x":
        case "X":
        case "Backspace":
          handleBButton();
          break;
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [screen, powerOn, selectedProject, selectedSkill]);

  useEffect(() => {
    if (screenRef.current) {
      screenRef.current.scrollTop = 0;
    }
  }, [screen]);

  const renderScreenContent = () => {
    if (!powerOn) {
      return (
        <div className="flex items-center justify-center h-full">
          <p className="text-gb-dark text-[8px] font-pixel opacity-40">
            POWER OFF
          </p>
        </div>
      );
    }

    if (!booted) {
      return (
        <div className="flex items-center justify-center h-full">
          <p className="text-gb-dark text-[10px] font-pixel">
            {bootText}
            <span className="blink-pixel">_</span>
          </p>
        </div>
      );
    }

    switch (screen) {
      case "title":
        return (
          <div className="flex flex-col items-center justify-center h-full px-2 screen-content">
            <p className="text-gb-dark text-[10px] font-pixel mb-2">
              LERØY CONSOLE
            </p>
            <p className="text-gb-dark text-[8px] font-pixel mb-1">
              ───────────────
            </p>
            <p className="text-gb-dark text-[7px] font-pixel mb-4 opacity-70">
              FULL-STACK ENGINEER
            </p>

            {/* Title screen art */}
            <div className="text-gb-dark text-[6px] font-pixel leading-tight mb-4 opacity-80">
              <pre className="font-pixel text-[5px] leading-tight">
{`  ╔══════════════╗
  ║  PRESS START ║
  ╚══════════════╝`}
              </pre>
            </div>

            <div className="flex gap-2 items-center">
              <button
                onClick={handleAButton}
                className="text-gb-dark text-[7px] font-pixel border border-gb-dark px-3 py-1 
                  hover:bg-gb-dark hover:text-screen-bg transition-colors active:translate-y-[1px] cursor-pointer"
              >
                START
              </button>
            </div>

            <p className="text-gb-dark text-[6px] font-pixel mt-4 opacity-60">
              ENTER → START | X → BACK
            </p>
          </div>
        );

      case "about":
        return (
          <div className="p-2 screen-content">
            <p className="text-gb-dark text-[7px] font-pixel mb-2">
              &gt; PLAYER SELECT
            </p>
            <p className="text-gb-dark text-[8px] font-pixel mb-1">
              LERØY ADONIS
            </p>
            <p className="text-gb-dark text-[6px] font-pixel mb-3 opacity-70">
              LV.25 FULL-STACK DEV
            </p>
            <div className="border border-gb-dark p-2 mb-2">
              <p className="text-gb-dark text-[6px] font-pixel leading-relaxed">
                South African full-stack developer building production-grade web
                apps, AI-powered platforms &amp; mobile experiences for the local
                market.
              </p>
            </div>
            <div className="flex justify-between text-gb-dark text-[6px] font-pixel mt-1">
              <span>HP: ∞</span>
              <span>ATK: 99</span>
              <span>DEF: 99</span>
              <span>SPD: 99</span>
            </div>
            <div className="mt-2 text-gb-dark text-[6px] font-pixel opacity-60">
              → NEXT: GAME LIBRARY
            </div>
          </div>
        );

      case "projects":
        return (
          <div className="p-2 screen-content">
            <p className="text-gb-dark text-[7px] font-pixel mb-2">
              &gt; GAME LIBRARY
            </p>

            {/* Cartridge slot visual */}
            <div className="border border-gb-dark p-1 mb-2 bg-gb-dark/10 min-h-[20px]">
              {projects[selectedProject] && (
                <div className="cartridge-enter">
                  <p className="text-gb-dark text-[7px] font-pixel">
                    🎮 {projects[selectedProject].title}
                  </p>
                  <p className="text-gb-dark text-[5px] font-pixel opacity-70">
                    {projects[selectedProject].subtitle}
                  </p>
                </div>
              )}
            </div>

            {/* Project list */}
            <div className="space-y-[2px] max-h-[100px] overflow-hidden">
              {projects.map((p, i) => (
                <div
                  key={p.title}
                  className={`flex items-center gap-1 px-1 py-[2px] cursor-pointer ${
                    i === selectedProject
                      ? "bg-gb-dark text-screen-bg"
                      : "text-gb-dark opacity-60"
                  }`}
                  onClick={() => setSelectedProject(i)}
                >
                  <span className="text-[5px] font-pixel">
                    {i === selectedProject ? "▸" : " "}
                  </span>
                  <span className="text-[6px] font-pixel truncate">
                    {p.title}
                  </span>
                  <span className="text-[4px] font-pixel ml-auto">
                    {p.tech.slice(0, 2).join(" ")}
                  </span>
                </div>
              ))}
            </div>

            {/* Description */}
            {projects[selectedProject] && (
              <div className="mt-1 border-t border-gb-dark/30 pt-1">
                <p className="text-gb-dark text-[5px] font-pixel">
                  {projects[selectedProject].desc}
                </p>
              </div>
            )}

            <div className="mt-1 text-gb-dark text-[5px] font-pixel opacity-50">
              ↑↓ SELECT | → SKILLS
            </div>
          </div>
        );

      case "skills":
        return (
          <div className="p-2 screen-content">
            <p className="text-gb-dark text-[7px] font-pixel mb-2">
              &gt; POWER-UPS
            </p>

            {/* Progress bar mockup */}
            <div className="mb-2">
              <p className="text-gb-dark text-[5px] font-pixel mb-1">
                MASTERY LEVEL
              </p>
              <div className="w-full h-[6px] border border-gb-dark bg-gb-dark/10">
                <div
                  className="h-full bg-gb-dark transition-all duration-300"
                  style={{ width: `${(skills.length / 20) * 100}%` }}
                />
              </div>
              <p className="text-gb-dark text-[4px] font-pixel mt-[2px] opacity-60">
                {skills.length}/20 TECHNIQUES
              </p>
            </div>

            {/* Skills grid */}
            <div className="grid grid-cols-2 gap-[2px] max-h-[100px] overflow-y-auto">
              {skills.map((s, i) => (
                <div
                  key={s}
                  className={`text-[5px] font-pixel px-1 py-[2px] ${
                    i === selectedSkill
                      ? "bg-gb-dark text-screen-bg"
                      : "text-gb-dark"
                  }`}
                  onClick={() => setSelectedSkill(i)}
                >
                  {i === selectedSkill ? "★ " : "  "}
                  {s}
                </div>
              ))}
            </div>

            <div className="mt-1 text-gb-dark text-[5px] font-pixel opacity-50">
              ↑↓ SELECT | → CONTACT
            </div>
          </div>
        );

      case "contact":
        return (
          <div className="p-2 screen-content">
            <p className="text-gb-dark text-[7px] font-pixel mb-2">
              &gt; OPTIONS / CONTACT
            </p>

            <div className="border border-gb-dark p-2 mb-2">
              <p className="text-gb-dark text-[6px] font-pixel mb-2">
                SEND MESSAGE
              </p>
              <div className="space-y-1">
                <a
                  href="https://github.com/LeroyAdonis"
                  target="_blank"
                  className="block text-gb-dark text-[6px] font-pixel hover:underline"
                >
                  ▸ GITHUB: @LeroyAdonis
                </a>
                <a
                  href="https://www.linkedin.com/in/leroy-adonis/"
                  target="_blank"
                  className="block text-gb-dark text-[6px] font-pixel hover:underline"
                >
                  ▸ LINKEDIN: Leroy Adonis
                </a>
                <a
                  href="mailto:leroy@example.com"
                  className="block text-gb-dark text-[6px] font-pixel hover:underline"
                >
                  ▸ EMAIL: leroy@example.com
                </a>
              </div>
            </div>

            <div className="border border-gb-dark p-2">
              <p className="text-gb-dark text-[6px] font-pixel mb-1">
                STATUS
              </p>
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-gb-dark led-glow" />
                <span className="text-gb-dark text-[6px] font-pixel">
                  ONLINE — READY FOR QUESTS
                </span>
              </div>
            </div>

            <div className="mt-2 text-gb-dark text-[5px] font-pixel opacity-50">
              X TO GO BACK
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-2 sm:p-4 bg-[#0f0f1a]">
      {/* Main Console Body */}
      <div
        className="relative bg-console-body rounded-[24px] border-2 border-console-border
        shadow-[0_0_30px_rgba(233,69,96,0.15),inset_0_0_20px_rgba(0,0,0,0.5)]
        w-full max-w-[360px] sm:max-w-[380px] select-none"
      >
        {/* Console Top Section */}
        <div className="px-4 sm:px-6 pt-4 sm:pt-6 pb-2">
          {/* Brand label */}
          <div className="flex items-center justify-between mb-2">
            <p className="text-[7px] font-pixel text-slate-500 tracking-wider">
              LERØY CONSOLE
            </p>
            <div className="flex items-center gap-1">
              <div
                className={`w-1.5 h-1.5 rounded-full ${
                  powerOn ? "bg-console-accent led-glow" : "bg-slate-700"
                }`}
              />
              <span className="text-[5px] font-pixel text-slate-600">
                {powerOn ? "ON" : "OFF"}
              </span>
            </div>
          </div>
        </div>

        {/* Screen Bezel */}
        <div className="mx-4 sm:mx-6 bg-[#222244] rounded-lg p-1.5 shadow-inner">
          <div
            ref={screenRef}
            className="relative bg-screen-bg rounded aspect-[4/3] overflow-hidden screen-scanlines
              shadow-[inset_0_0_15px_rgba(0,0,0,0.3)]"
          >
            {/* Screen content */}
            <div className="relative z-10 w-full h-full overflow-y-auto">
              {renderScreenContent()}
            </div>
          </div>
        </div>

        {/* Controls Area */}
        <div className="px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between">
          {/* D-Pad */}
          <div className="relative w-[72px] h-[72px] sm:w-[80px] sm:h-[80px]">
            {/* Up */}
            <button
              onClick={handleDpadUp}
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[22px] h-[22px] sm:w-[24px] sm:h-[24px]
                bg-[#2a2a3e] border border-[#3a3a4e] rounded-sm
                active:translate-y-[1px] transition-transform cursor-pointer
                flex items-center justify-center"
              aria-label="Up"
            >
              <span className="text-[8px] text-slate-400">▲</span>
            </button>
            {/* Down */}
            <button
              onClick={handleDpadDown}
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[22px] h-[22px] sm:w-[24px] sm:h-[24px]
                bg-[#2a2a3e] border border-[#3a3a4e] rounded-sm
                active:translate-y-[1px] transition-transform cursor-pointer
                flex items-center justify-center"
              aria-label="Down"
            >
              <span className="text-[8px] text-slate-400">▼</span>
            </button>
            {/* Left */}
            <button
              onClick={handleDpadLeft}
              className="absolute left-0 top-1/2 -translate-y-1/2 w-[22px] h-[22px] sm:w-[24px] sm:h-[24px]
                bg-[#2a2a3e] border border-[#3a3a4e] rounded-sm
                active:translate-x-[1px] transition-transform cursor-pointer
                flex items-center justify-center"
              aria-label="Left"
            >
              <span className="text-[8px] text-slate-400">◄</span>
            </button>
            {/* Right */}
            <button
              onClick={handleDpadRight}
              className="absolute right-0 top-1/2 -translate-y-1/2 w-[22px] h-[22px] sm:w-[24px] sm:h-[24px]
                bg-[#2a2a3e] border border-[#3a3a4e] rounded-sm
                active:translate-x-[1px] transition-transform cursor-pointer
                flex items-center justify-center"
              aria-label="Right"
            >
              <span className="text-[8px] text-slate-400">►</span>
            </button>
            {/* Center */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 
              w-[22px] h-[22px] sm:w-[24px] sm:h-[24px] bg-[#222238] rounded-sm" />
          </div>

          {/* A/B Buttons */}
          <div className="flex items-center gap-4 sm:gap-5">
            {/* B Button */}
            <button
              onClick={handleBButton}
              className="w-[28px] h-[28px] sm:w-[32px] sm:h-[32px] rounded-full
                bg-console-accent shadow-[0_2px_0_#8a1a30] 
                active:translate-y-[1px] transition-transform cursor-pointer
                flex items-center justify-center"
              aria-label="B button"
            >
              <span className="text-[8px] sm:text-[10px] font-pixel text-white">B</span>
            </button>
            {/* A Button */}
            <button
              onClick={handleAButton}
              className="w-[28px] h-[28px] sm:w-[32px] sm:h-[32px] rounded-full
                bg-console-accent shadow-[0_2px_0_#8a1a30]
                active:translate-y-[1px] transition-transform cursor-pointer
                flex items-center justify-center"
              aria-label="A button"
            >
              <span className="text-[8px] sm:text-[10px] font-pixel text-white">A</span>
            </button>
          </div>
        </div>

        {/* Start / Select + Power */}
        <div className="px-6 pb-6 flex items-center justify-between">
          {/* Start/Select */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setScreen("title")}
              className="px-3 py-1 text-[6px] font-pixel text-slate-500 bg-[#222238] 
                border border-[#3a3a4e] rounded-sm active:translate-y-[1px] transition-transform cursor-pointer"
            >
              SELECT
            </button>
            <button
              onClick={handleAButton}
              className="px-3 py-1 text-[6px] font-pixel text-slate-400 bg-[#222238] 
                border border-[#3a3a4e] rounded-sm active:translate-y-[1px] transition-transform cursor-pointer"
            >
              START
            </button>
          </div>

          {/* Power button */}
          <button
            onClick={togglePower}
            className="w-[18px] h-[18px] rounded-full bg-slate-700 border border-slate-600
              active:translate-y-[1px] transition-transform cursor-pointer
              flex items-center justify-center"
            aria-label="Power"
          >
            <span className="text-[6px] text-slate-500">⏻</span>
          </button>
        </div>

        {/* Speaker grills */}
        <div className="px-6 pb-4 flex justify-center gap-1">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="w-[3px] h-[8px] bg-[#2a2a3e] rounded-full"
            />
          ))}
        </div>
      </div>

      {/* Instructions */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 text-center">
        <p className="text-[6px] font-pixel text-slate-700">
          ARROWS: NAVIGATE • A/Z/ENTER: SELECT • X/BACKSPACE: BACK
        </p>
        <p className="text-[5px] font-pixel text-slate-800 mt-1">
          DESIGN 2 OF 2 • RETRO CONSOLE EDITION
        </p>
      </div>
    </div>
  );
}
