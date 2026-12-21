"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

interface AgentViewState {
  isAgentView: boolean;
  setIsAgentView: (isAgentView: boolean) => void;
}

const AgentViewContext = createContext<AgentViewState | undefined>(undefined);

export function AgentViewProvider({ children }: { children: ReactNode }) {
  const [isAgentView, setIsAgentView] = useState(false);
  return <AgentViewContext value={{ isAgentView, setIsAgentView }}>{children}</AgentViewContext>;
}

export function useAgentView(): AgentViewState {
  const state = useContext(AgentViewContext);
  if (state === undefined) throw new Error("useAgentView needs an AgentViewProvider");
  return state;
}
