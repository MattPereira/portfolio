import type { Metadata } from "next";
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
      <Experience />
      <Projects />
      <Videos />
      <Hackathons />
      <Education />
    </>
  );
}
