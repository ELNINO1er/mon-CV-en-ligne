import { JsonLd, identityGraph } from "@/lib/seo";
import { HomeHero } from "@/components/home/HomeHero";
import { IntroStatement } from "@/components/home/IntroStatement";
import { ProjectStack } from "@/components/home/ProjectStack";
import { ServicesList } from "@/components/home/ServicesList";
import { ExperienceChapter } from "@/components/home/ExperienceChapter";
import { Mosaic } from "@/components/home/Mosaic";
import { ContactChapter } from "@/components/home/ContactChapter";

export default function Home() {
  return (
    <>
      <JsonLd data={identityGraph} />
      <HomeHero />
      <IntroStatement />
      <ProjectStack />
      <ServicesList />
      <ExperienceChapter />
      <Mosaic />
      <ContactChapter />
    </>
  );
}
