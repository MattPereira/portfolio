"use client";

import { usePathname } from "next/navigation";
import { useAgentView } from "@/components/agent-view/agent-view-provider";
import { AskYourAgent } from "@/components/agent-view/ask-your-agent";

export function ClosingAskYourAgent() {
  const { isAgentView } = useAgentView();
  const isShownAfterLanding = usePathname() === "/" && !isAgentView;
  return isShownAfterLanding ? null : <AskYourAgent className="border-t" />;
}
