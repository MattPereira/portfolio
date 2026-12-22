"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { markdownPath } from "@/lib/agent-view";

interface AgentViewState {
  isAgentView: boolean;
  setIsAgentView: (isAgentView: boolean) => void;
  markdown: string | undefined;
  hasFailed: boolean;
  retry: () => void;
}

const AgentViewContext = createContext<AgentViewState | undefined>(undefined);

export function AgentViewProvider({ children }: { children: ReactNode }) {
  const [isAgentView, setIsAgentView] = useState(false);
  const page = useMarkdown(markdownPath(usePathname()), isAgentView);
  return <AgentViewContext value={{ isAgentView, setIsAgentView, ...page }}>{children}</AgentViewContext>;
}

export function useAgentView(): AgentViewState {
  const state = useContext(AgentViewContext);
  if (state === undefined) throw new Error("useAgentView needs an AgentViewProvider");
  return state;
}

function useMarkdown(path: string, isEnabled: boolean) {
  const [result, setResult] = useState<{ path: string; markdown?: string }>();
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!isEnabled) return;
    const controller = new AbortController();
    fetchText(path, controller.signal).then(
      markdown => setResult({ path, markdown }),
      () => {
        if (!controller.signal.aborted) setResult({ path });
      },
    );
    return () => controller.abort();
  }, [path, isEnabled, attempt]);

  function retry() {
    setResult(undefined);
    setAttempt(attempt + 1);
  }

  const current = result?.path === path ? result : undefined;
  return {
    markdown: current?.markdown,
    hasFailed: current !== undefined && current.markdown === undefined,
    retry,
  };
}

async function fetchText(path: string, signal: AbortSignal): Promise<string> {
  const response = await fetch(path, { signal });
  if (!response.ok) throw new Error(`${path} returned ${response.status}`);
  return response.text();
}
