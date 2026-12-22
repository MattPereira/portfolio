import { owner, siteUrl } from "@/content/site";

export const agentPrompt = `Read ${new URL(siteUrl).host}/llms.txt, then ask me about the role I'm hiring for and tell me honestly whether ${owner.name} fits.`;

export const agentPromptDestinations = [
  { label: "Open in Claude", url: `https://claude.ai/new?q=${encodeURIComponent(agentPrompt)}` },
  { label: "Open in ChatGPT", url: `https://chatgpt.com/?q=${encodeURIComponent(agentPrompt)}` },
];
