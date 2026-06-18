import { getAbout, getProjects, getSkills } from '@/lib/api';
import HeroSection from '@/components/HeroSection';
import ProjectsSection from '@/components/ProjectsSection';
import SkillsSection from '@/components/SkillsSection';
import ContactSection from '@/components/ContactSection';

export default async function Home() {
  const about = await getAbout();
  const projects = await getProjects();

console.log("PROJECTS:", projects);
console.log("IS ARRAY:", Array.isArray(projects));
  const skills = await getSkills();

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <HeroSection about={about} />
      <SkillsSection skills={skills} />
      <ProjectsSection projects={projects} />
      <ContactSection />
    </main>
  );
}