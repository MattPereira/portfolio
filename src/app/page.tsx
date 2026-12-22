import type { Metadata } from "next";
import { AskYourAgent } from "@/components/agent-view/ask-your-agent";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Hackathons } from "@/components/sections/hackathons";
import { Landing } from "@/components/sections/landing";
import { Projects } from "@/components/sections/projects";
import { Videos } from "@/components/sections/videos";

export const metadata: Metadata = {
  alternates: { types: { "text/markdown": "/llms.txt" } },
};

export default function Home() {
  return (
    <>
      <Landing />
      <AskYourAgent className="border-b even:bg-band" />
      <Experience />
      <Projects />
      <Videos />
      <Hackathons />
      <Education />
    </>
  );
}
