import { useEffect } from "react";
import HeroSection from "../components/sections/HeroSection";
import AboutSection from "../components/sections/AboutSection";
import ExperienceSection from "../components/sections/ExperienceSection";
import SkillsSection from "../components/sections/SkillsSection";
import ProjectsSection from "../components/sections/ProjectsSection";
import JournalPreviewSection from "../components/sections/JournalPreviewSection";
import CertificationsSection from "../components/sections/CertificationsSection";
import EducationSection from "../components/sections/EducationSection";
import ContactSection from "../components/sections/ContactSection";
import { applyPageSeo } from "../utils/seo";

export default function HomePage() {
  useEffect(() => {
    applyPageSeo({
      title: "Biozid Bhuiyan Tonoy | Cybersecurity Engineer",
      description:
        "Cybersecurity Engineer focused on SOC operations, SIEM monitoring, endpoint protection, threat analysis, and security investigations.",
      path: "/",
      type: "website",
    });
  }, []);
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <EducationSection />
      <SkillsSection />
      <ProjectsSection />
      <JournalPreviewSection />
      <CertificationsSection />
      <ContactSection />
    </>
  );
}
