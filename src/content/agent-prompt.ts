import { owner, siteUrl } from "@/content/site";

export const agentPrompt = `Read ${new URL(siteUrl).host}/llms.txt, ask me about the role I'm hiring for, then tell me honestly if ${owner.name.split(" ")[0]} fits, citing his code.`;

export const agentPromptDestinations = [
  { name: "Claude", url: `https://claude.ai/new?q=${encodeURIComponent(agentPrompt)}` },
  { name: "ChatGPT", url: `https://chatgpt.com/?q=${encodeURIComponent(agentPrompt)}` },
];
