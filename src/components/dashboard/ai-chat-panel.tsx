"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  BrainCircuit,
  Send,
  Sparkles,
  User,
  Loader2,
  ChevronDown,
  Lightbulb,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { sendCopilotMessage } from "@/actions/ai";
import { showToast } from "@/lib/toast";
import { sanitizeHtml } from "@/lib/sanitize";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  confidence?: number;
}

const STARTER_MESSAGES: Message[] = [
  {
    id: "welcome",
    role: "assistant",
    content:
      "Hello! I am your Senior Business Consultant copilot. I have completed a diagnostic review of InsightIQ's telemetry. MRR is strong at **$214.8K** (+19.4%), but SMB accounts show a **1.8% MoM churn increase**. Select a prompt below or type your inquiry to outline strategic solutions.",
    timestamp: "Just now",
    confidence: 99,
  },
];

const SUGGESTED_PROMPTS = [
  "Explain today's performance",
  "Why are sales dropping?",
  "Predict next month",
  "Summarize my business",
  "Recommend improvements",
];

export function AiChatPanel() {
  const [messages, setMessages] = useState<Message[]>(STARTER_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isExpanded) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isExpanded]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isTyping) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setInput("");
    setIsTyping(true);

    try {
      const historyPayload = newHistory.map(m => ({
        role: m.role,
        content: m.content
      }));
      
      const reply = await sendCopilotMessage(historyPayload);

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        confidence: 91,
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
      showToast.error("Copilot Error", "Failed to retrieve consultant synthesis.");
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <Card
      role="region"
      aria-labelledby="chat-panel-title"
      className="border-primary/20 bg-gradient-to-b from-primary/[0.03] to-card overflow-hidden relative card-linear-glow hover:border-border/90 transition-colors duration-200 min-h-0"
    >
      <div className="h-0.5 w-full bg-gradient-to-r from-primary via-secondary to-accent" aria-hidden="true" />

      <CardHeader className="pb-0 px-4 pt-4 sm:px-5 sm:pt-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary shadow-sm shadow-primary/30" aria-hidden="true">
              <BrainCircuit className="h-4 w-4 text-white" aria-hidden="true" />
            </div>
            <div>
              <CardTitle id="chat-panel-title" className="text-lg sm:text-xl font-semibold text-foreground tracking-tight leading-tight">AI Business Copilot</CardTitle>
              <p className="text-[10px] sm:text-xs text-muted-foreground">InsightIQ Engine v2.1</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="success" dot dotPulse className="text-[10px] h-4" aria-label="Copilot is online">
              Online
            </Badge>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-muted-foreground touch-target"
              onClick={() => setIsExpanded(!isExpanded)}
              aria-label={isExpanded ? "Collapse chat panel" : "Expand chat panel"}
              aria-expanded={isExpanded}
            >
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform",
                  isExpanded && "rotate-180"
                )}
                aria-hidden="true"
              />
            </Button>
          </div>
        </div>
      </CardHeader>

      {isExpanded && (
        <CardContent className="px-4 pt-3 pb-4 sm:px-5 sm:pt-4 sm:pb-5 space-y-3 sm:space-y-4">
          <div
            className="space-y-3 max-h-64 sm:max-h-72 overflow-y-auto pr-1"
            role="log"
            aria-live="polite"
            aria-label="Chat messages"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex gap-2.5",
                  msg.role === "user" && "flex-row-reverse"
                )}
              >
                <div
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold mt-0.5",
                    msg.role === "assistant"
                      ? "bg-gradient-to-br from-primary to-secondary text-white shadow-sm"
                      : "bg-muted text-muted-foreground"
                  )}
                  aria-hidden="true"
                >
                  {msg.role === "assistant" ? (
                    <Sparkles className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                  ) : (
                    <User className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </div>

                <div
                  className={cn(
                    "max-w-[82%] space-y-1",
                    msg.role === "user" && "items-end flex flex-col"
                  )}
                >
                  <div
                    className={cn(
                      "rounded-2xl px-3 sm:px-4 py-2.5 sm:py-3 font-sans",
                      msg.role === "assistant"
                        ? "bg-muted/60 text-foreground rounded-tl-sm text-sm sm:text-[16px] leading-[1.75] font-normal"
                        : "bg-primary text-primary-foreground rounded-tr-sm text-[14px] sm:text-[15px] leading-relaxed font-normal"
                    )}
                    dangerouslySetInnerHTML={{ __html: sanitizeHtml(msg.content) }}
                  />
                  <div
                    className={cn(
                      "flex items-center gap-2 px-1",
                      msg.role === "user" && "flex-row-reverse"
                    )}
                  >
                    <span className="text-[10px] text-muted-foreground/60 font-tabular">
                      {msg.timestamp}
                    </span>
                    {msg.confidence && (
                      <span className="text-[10px] font-mono text-primary/70 font-tabular" aria-label={`Confidence: ${msg.confidence} percent`}>
                        {msg.confidence}% conf.
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2.5" role="status" aria-live="polite">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary" aria-hidden="true">
                  <Sparkles className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                </div>
                <div className="bg-muted/60 rounded-2xl rounded-tl-sm px-3 sm:px-4 py-2.5 sm:py-3 flex items-center gap-1.5">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" aria-hidden="true" />
                  <span className="text-[11px] sm:text-xs text-muted-foreground italic">
                    Consulting business models...
                  </span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="flex flex-wrap gap-1.5" aria-label="Suggested prompts">
            <div className="flex items-center gap-1 text-[10px] sm:text-xs text-muted-foreground w-full mb-0.5">
              <Lightbulb className="h-3 w-3" aria-hidden="true" />
              Suggested
            </div>
            {SUGGESTED_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                onClick={() => sendMessage(prompt)}
                disabled={isTyping}
                className="text-[10px] sm:text-xs px-2.5 py-1 rounded-lg bg-muted/60 hover:bg-primary/10 hover:text-primary border border-border/50 hover:border-primary/30 transition-colors text-muted-foreground disabled:opacity-50 touch-target"
                aria-label={`Ask: ${prompt}`}
              >
                {prompt}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 pt-1">
            <label htmlFor="copilot-input" className="sr-only">
              Ask the AI business copilot
            </label>
            <input
              id="copilot-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a consultant about MRR, churn, opex, forecasts..."
              disabled={isTyping}
              className="flex-1 h-9 rounded-lg sm:rounded-xl border border-input bg-background/70 px-3.5 text-sm sm:text-[15px] font-normal text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:opacity-60"
            />
            <Button
              type="submit"
              size="icon"
              disabled={!input.trim() || isTyping}
              variant="gradient"
              className="h-9 w-9 rounded-xl shrink-0 self-end sm:self-auto touch-target"
              aria-label={isTyping ? "Waiting for response" : "Send message"}
            >
              {isTyping ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Send className="h-4 w-4" aria-hidden="true" />
              )}
            </Button>
          </form>
        </CardContent>
      )}
    </Card>
  );
}
