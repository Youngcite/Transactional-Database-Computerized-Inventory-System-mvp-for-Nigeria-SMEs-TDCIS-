"use client";

import React, { useEffect, useState } from "react";
import { Terminal, Circle } from "lucide-react";

export default function HeroTerminal() {
  const [terminalLines, setTerminalLines] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const lines = [
    "Initializing secure connection to youngcite.dev...",
    "SSH session established. Auth successful [RSA Key Fingerprint: OK]",
    "$ ping -c 3 youngcite.dev",
    "64 bytes from 127.0.0.1: icmp_seq=1 ttl=64 time=0.04 ms",
    "64 bytes from 127.0.0.1: icmp_seq=2 ttl=64 time=0.03 ms",
    "64 bytes from 127.0.0.1: icmp_seq=3 ttl=64 time=0.05 ms",
    "--- youngcite.dev ping statistics ---",
    "3 packets transmitted, 3 received, 0% packet loss, time 2004ms",
    "rtt min/avg/max = 0.03/0.04/0.05 ms (Status: 100% Reliable)",
    "$ query_capabilities --user=oyebamiji_azeez",
    "Loading engineer profile...",
    "[SUCCESS] Networks monitored: IHS Towers nationwide infrastructure (24/7 Service Assurance)",
    "[SUCCESS] Automation systems: active (n8n, custom AI Agents, OpenAI integrations)",
    "[SUCCESS] Backend infrastructure: Node.js, PHP, MySQL, PostgreSQL, REST APIs",
    "Current status: Active & Available for strategic collaborations.",
  ];

  useEffect(() => {
    if (currentIndex < lines.length) {
      const timer = setTimeout(() => {
        setTerminalLines((prev) => [...prev, lines[currentIndex]]);
        setCurrentIndex((prev) => prev + 1);
      }, currentIndex === 0 ? 300 : currentIndex === 2 || currentIndex === 9 ? 800 : 350);
      return () => clearTimeout(timer);
    }
  }, [currentIndex]);

  return (
    <div className="w-full max-w-2xl mx-auto rounded-xl border border-zinc-200/20 dark:border-zinc-800/80 bg-zinc-950/90 shadow-2xl backdrop-blur-md overflow-hidden font-mono text-[11px] sm:text-xs leading-relaxed text-emerald-400">
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-zinc-900 border-b border-zinc-200/10 dark:border-zinc-800/50">
        <div className="flex items-center gap-2">
          <Circle className="w-3 h-3 fill-rose-500 text-rose-500" />
          <Circle className="w-3 h-3 fill-amber-500 text-amber-500" />
          <Circle className="w-3 h-3 fill-emerald-500 text-emerald-500" />
        </div>
        <div className="flex items-center gap-2 text-zinc-400 font-medium">
          <Terminal className="w-4 h-4 text-zinc-500" />
          <span>Surveillance_Console_v2.6</span>
        </div>
        <div className="w-12" />
      </div>

      {/* Code contents */}
      <div className="p-4 sm:p-5 h-72 sm:h-80 overflow-y-auto space-y-2 select-text selection:bg-emerald-500/20 scrollbar-thin scrollbar-thumb-zinc-800">
        {terminalLines.map((line, idx) => {
          let textClass = "text-emerald-400";
          if (line.startsWith("$")) {
            textClass = "text-zinc-100 font-semibold";
          } else if (line.includes("[SUCCESS]")) {
            textClass = "text-blue-400";
          } else if (line.startsWith("---") || line.includes("statistics")) {
            textClass = "text-zinc-400";
          } else if (line.includes("Initializing") || line.includes("established")) {
            textClass = "text-amber-500/90";
          }
          return (
            <div key={idx} className={`${textClass} whitespace-pre-wrap flex items-start gap-1.5`}>
              {line.startsWith("$") ? null : <span className="text-zinc-600 select-none">&gt;</span>}
              <span>{line}</span>
            </div>
          );
        })}
        {currentIndex < lines.length && (
          <div className="flex items-center gap-1.5">
            <span className="text-zinc-600 select-none">&gt;</span>
            <span className="w-2 h-4 bg-emerald-400 animate-pulse inline-block" />
          </div>
        )}
      </div>
    </div>
  );
}