import { PageShell } from "@/components/site/PageShell";
import { Intro } from "@/components/site/Intro";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { WorkPreview } from "@/components/site/WorkPreview";
import { Studio } from "@/components/site/Studio";
import { CoursesTeaser } from "@/components/site/CoursesTeaser";
import { Contact } from "@/components/site/Contact";
import { useSeo } from "@/lib/seo";

export default function Index() {
  useSeo({
    title:
      "Liker's Software Solutions — Software, web applications & training in Chennai",
    description:
      "Liker's Software Solutions is a Chennai-based software studio building websites, web applications and digital products — plus hands-on software training.",
    path: "/",
  });

  return (
    <>
      <Intro />
      <PageShell>
        <Hero />
        <Services />
        <WorkPreview />
        <Studio />
        <CoursesTeaser />
        <Contact />
      </PageShell>
    </>
  );
}
