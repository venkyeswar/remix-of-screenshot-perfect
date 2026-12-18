import { createFileRoute } from "@tanstack/react-router";

import { About, Skills } from "@/components/portfolio/about-skills";
import { Contact } from "@/components/portfolio/contact";
import { CursorGlow } from "@/components/portfolio/effects";
import { Education, Experience, Projects } from "@/components/portfolio/experience-projects";
import { Hero } from "@/components/portfolio/hero";
import { Blog, Certifications, Footer, Resume } from "@/components/portfolio/more-sections";
import { Logo, Nav } from "@/components/portfolio/nav";
import { profile, projectFilters, type ProjectFilter } from "@/lib/portfolio-data";

const title = "Popuri Charan | Frontend Engineer & React Developer";
const description =
  "Portfolio of Popuri Charan, a Frontend Engineer with 2 years of experience building scalable React applications for enterprise clients such as Johnson & Johnson.";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Popuri Charan",
  jobTitle: "Frontend Engineer",
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  worksFor: { "@type": "Organization", name: "FissionLabs" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "NRI Institute of Technology" },
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: ["React", "Redux", "JavaScript", "TypeScript", "Angular", "Node.js", "Tailwind CSS"],
};

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { filter?: string } => {
    const filter = search["filter"];
    return typeof filter === "string" && filter ? { filter } : {};
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: "Popuri Charan, Frontend Engineer, React Developer, Web Developer, Redux, JavaScript" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(personJsonLd) }],
  }),
  component: Index,
});

function Index() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const filter: ProjectFilter = projectFilters.find((f) => f === search.filter) ?? "All";

  const setFilter = (f: ProjectFilter) => {
    void navigate({
      to: ".",
      search: f === "All" ? {} : { filter: f },
      replace: true,
      resetScroll: false,
    });
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <div aria-hidden="true" className="loader fixed inset-0 z-[90] flex flex-col items-center justify-center gap-6 bg-background">
        <Logo />
        <div className="h-0.5 w-40 overflow-hidden rounded-full bg-secondary">
          <div className="loader-bar h-full bg-linear-to-r from-neon-cyan to-neon-purple" />
        </div>
      </div>
      <CursorGlow />
      <Nav />
      <main id="main" className="relative z-[2]">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects filter={filter} onFilter={setFilter} />
        <Education />
        <Certifications />
        <Blog />
        <Resume />
        <Contact />
      </main>
      <div className="relative z-[2]">
        <Footer />
      </div>
    </>
  );
}
