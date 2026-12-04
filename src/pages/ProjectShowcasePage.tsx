import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Clock3, Github } from "lucide-react";
import SubPageHeader from "@/components/SubPageHeader";
import NotFound from "@/pages/NotFound";
import { getProjectShowcase } from "@/data/projectShowcases";

const ProjectShowcasePage = () => {
  const { category = "" } = useParams();
  const showcase = getProjectShowcase(category);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [category]);

  if (!showcase) return <NotFound />;

  return (
    <div className="min-h-screen bg-transparent text-foreground relative z-10">
      <SubPageHeader />
      <motion.main
        key={category}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16"
      >
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-mono text-neon hover:opacity-80 transition-opacity mb-8"
        >
          <ArrowLeft size={15} />
          Back to QA Lab
        </Link>

        <header className="max-w-3xl mb-10 md:mb-12">
          <p className="text-neon font-mono text-xs sm:text-sm uppercase mb-3">
            QA Lab / Project Showcase
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-4">
            {showcase.pageTitle}
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            {showcase.intro}
          </p>
        </header>

        {showcase.projects.length > 0 ? (
          <div className="grid lg:grid-cols-2 gap-5 md:gap-6">
            {showcase.projects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.35 }}
                className="bg-card border border-border rounded-lg p-5 sm:p-6 flex flex-col hover:border-neon/40 transition-colors"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h2 className="text-xl sm:text-2xl font-semibold leading-snug">
                    {project.title}
                  </h2>
                  <span className="shrink-0 text-neon/80 font-mono text-xs">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {project.overview}
                </p>

                <div className="space-y-5 flex-1">
                  {project.sections.map((section) => (
                    <section key={section.title} className="border-t border-border pt-4">
                      <h3 className="font-mono text-xs uppercase text-neon mb-3">
                        {section.title}
                      </h3>
                      <ul className="space-y-2">
                        {section.items.map((item) => (
                          <li key={item} className="flex gap-2 text-sm text-muted-foreground leading-relaxed">
                            <span className="text-neon mt-0.5" aria-hidden="true">›</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>

                <section className="border-t border-border pt-4 mt-6">
                  <h3 className="font-mono text-xs uppercase text-muted-foreground mb-3">
                    Technologies used
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span key={technology} className="border border-border rounded px-2.5 py-1 text-xs text-muted-foreground">
                        {technology}
                      </span>
                    ))}
                  </div>
                </section>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-neon px-4 py-2.5 text-sm font-medium text-neon hover:bg-neon hover:text-primary-foreground transition-colors w-full sm:w-fit"
                >
                  <Github size={16} />
                  View Project on GitHub
                  <ArrowUpRight size={15} />
                </a>
              </motion.article>
            ))}
          </div>
        ) : (
          <motion.section
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl border border-border bg-card rounded-lg p-6 sm:p-8"
          >
            <div className="flex items-start gap-4">
              <span className="w-11 h-11 shrink-0 rounded-md border border-neon/30 bg-neon/5 flex items-center justify-center text-neon">
                <Clock3 size={21} />
              </span>
              <div>
                <p className="font-mono text-xs uppercase text-neon mb-2">Coming Soon</p>
                <h2 className="text-xl font-semibold mb-2">More work is on the way</h2>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {showcase.comingSoonMessage}
                </p>
              </div>
            </div>
          </motion.section>
        )}
      </motion.main>
    </div>
  );
};

export default ProjectShowcasePage;