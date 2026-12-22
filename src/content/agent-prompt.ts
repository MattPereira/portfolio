import { owner, siteUrl } from "@/content/site";

export const agentPrompt = `Read ${new URL(siteUrl).host}/llms.txt, ask me about the role I'm hiring for, then tell me honestly if ${owner.name.split(" ")[0]} fits, citing his code.`;

export const agentPromptDestinations = [
  { label: "Open in Claude", url: `https://claude.ai/new?q=${encodeURIComponent(agentPrompt)}` },
  { label: "Open in ChatGPT", url: `https://chatgpt.com/?q=${encodeURIComponent(agentPrompt)}` },
];
