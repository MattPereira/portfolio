import type { Metadata } from "next";
import { Resume } from "@/components/resume";
import { owner } from "@/content/site";

export const metadata: Metadata = {
  title: `Resume | ${owner.name}`,
  description: `${owner.name}'s resume: experience, projects, skills and education.`,
};

export default function ResumePage() {
  return <Resume />;
}
