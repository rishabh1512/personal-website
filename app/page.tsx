import { InfoSection } from "@/app/_components/info";
import { ExperienceSection } from "@/app/_components/experience";
import { TechStackSection } from "@/app/_components/stack";
import { SocialSection } from "@/app/_components/social";

export default function HomePage() {
  return (
    <>
      <InfoSection />
      <ExperienceSection />
      <TechStackSection />
      <SocialSection />
    </>
  );
}
