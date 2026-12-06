import { useState, useEffect } from "react";
import { Github, ExternalLink, TestTube, Bug, Wifi, BarChart3, Database, LayoutGrid, List } from "lucide-react";
import SubPageHeader from "@/components/SubPageHeader";
import FadeInUp from "@/components/FadeInUp";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { getProjectShowcasePath, type ProjectShowcaseKey } from "@/data/projectShowcases";

type ProjectItem = {
  title: string;
  description: string;
  tech: string[];
  github: string;
  icon: typeof TestTube;
  category?: ProjectShowcaseKey;
};

const breakProjects: ProjectItem[] = [
  {
    title: "Manual Testing World",
    description:
      "Designed and executed comprehensive test cases. Conducted exploratory testing to uncover edge-case defects. Documented and reported all findings systematically.",
    tech: ["Manual Testing", "Test Cases", "Exploratory Testing", "Defect Reporting"],
    github: "https://github.com/xavier552/Manual_Test_Practice",
    icon: TestTube,
  },
  {
    title: "Automation Testing World",
    description:
      "Designed, developed, and executed automated test scripts to validate application functionality and improve software reliability. Implemented automated regression testing to identify defects, verify critical user journeys, and ensure consistent application behavior. Focused on building maintainable automation solutions to improve test coverage and reduce repetitive manual testing efforts.",
    tech: ["Selenium WebDriver", "TestNG", "Maven", "Page Object Model", "Java"],
    github: "#",
    icon: Bug,
    category: "automation",
  },
];

const thinkProjects: ProjectItem[] = [
  {
    title: "API Testing",
    description:
      "Validated RESTful APIs using Postman with comprehensive request/response verification. Tested GET, POST, PUT, DELETE endpoints with status code validation, schema checks, and environment-based configurations.",
    tech: ["Postman", "REST API", "JSON", "Status Codes", "Collections", "Newman"],
    github: "https://github.com/xavier552/POSTMAN_REST-APIs",
    icon: Wifi,
    category: "api",
  },
  {
    title: "Performance Testing",
    description:
      "A dedicated place for performance-testing work. Public project details and verified results are coming soon.",
    tech: ["Performance Testing"],
    github: "#",
    icon: BarChart3,
    category: "performance",
  },
  {
    title: "SQL Testing",
    description:
      "SQL practice covering query basics, joins, aggregations, subqueries, and DDL/DML operations. Dedicated database-validation scenarios and pass/fail results are not documented in the repository.",
    tech: ["SQL", "T-SQL", "Relational Queries", "Joins", "Aggregations"],
    github: "https://github.com/xavier552/Sql_Full_query-",
    icon: Database,
    category: "sql",
  },
];

interface ProjectCardProps {
  project: typeof breakProjects[0];
  index: number;
  view: "grid" | "list";
}

const ProjectCard = ({ project, index, view }: ProjectCardProps) => {
  const Icon = project.icon;
  const navigate = useNavigate();
  const openCategory = () => {
    if (project.category) navigate(getProjectShowcasePath(project.category));
  };
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (project.category && event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      openCategory();
    }
  };

  if (view === "list") {
    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.05 + index * 0.05 }}
        className={`bg-card border border-border rounded-lg p-5 hover:border-neon/40 transition-all group flex items-start gap-5 ${project.category ? "cursor-pointer" : ""}`}
        role={project.category ? "link" : undefined}
        tabIndex={project.category ? 0 : undefined}
        aria-label={project.category ? `View ${project.title} projects` : undefined}
        onClick={openCategory}
        onKeyDown={handleKeyDown}
      >
        <div className="shrink-0 mt-1"><Icon className="text-neon" size={24} /></div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold mb-1 group-hover:text-neon transition-colors">{project.title}</h3>
          <p className="text-muted-foreground text-sm leading-relaxed mb-2">{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="text-xs font-mono text-muted-foreground">{t}</span>
            ))}
          </div>
        </div>
        <div className="shrink-0 flex items-center gap-4">
          {project.category && (
            <Link to={getProjectShowcasePath(project.category)} onClick={(event) => event.stopPropagation()} className="text-xs font-medium text-neon hover:opacity-80">
              View Works
            </Link>
          )}
          {project.github !== "#" && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" onClick={(event) => event.stopPropagation()} aria-label={`Open ${project.title} GitHub repository`} className="text-muted-foreground hover:text-neon transition-colors">
              <Github size={18} />
            </a>
          )}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + index * 0.1 }}
      className={`bg-card border border-border rounded-lg p-6 hover:border-neon/40 transition-all group hover:-translate-y-1 duration-300 flex flex-col ${project.category ? "cursor-pointer" : ""}`}
      role={project.category ? "link" : undefined}
      tabIndex={project.category ? 0 : undefined}
      aria-label={project.category ? `View ${project.title} projects` : undefined}
      onClick={openCategory}
      onKeyDown={handleKeyDown}
    >
      <div className="mb-4"><Icon className="text-neon" size={28} /></div>
      <h3 className="text-lg font-semibold mb-2 group-hover:text-neon transition-colors">{project.title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">{project.description}</p>
      <div className="flex flex-wrap gap-2 mb-5">
        {project.tech.map((t) => (
          <span key={t} className="text-xs font-mono text-muted-foreground">{t}</span>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-4">
      {project.category && (
        <Link
          to={getProjectShowcasePath(project.category)}
          onClick={(event) => event.stopPropagation()}
          className="inline-flex items-center gap-2 text-neon hover:opacity-80 transition-opacity text-sm font-medium w-fit"
        >
          <ExternalLink size={16} />
          <span>View Works</span>
        </Link>
      )}
      {project.github !== "#" ? (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => event.stopPropagation()}
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-neon transition-colors text-sm font-medium group/link w-fit"
        >
          <Github size={16} className="transition-transform group-hover/link:scale-110" />
          <span className="relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-neon group-hover/link:after:w-full after:transition-all after:duration-300">
            View on GitHub
          </span>
        </a>
      ) : project.category === "performance" ? (
        <span className="inline-flex items-center gap-2 text-muted-foreground text-sm font-medium w-fit">
          <span>Coming Soon</span>
        </span>
      ) : !project.category ? (
        <span className="inline-flex items-center gap-2 text-muted-foreground text-sm font-medium w-fit">
          <span>Repository link coming soon</span>
        </span>
      ) : null}
      </div>
    </motion.div>
  );
};

const AllProjects = () => {
  const [view, setView] = useState<"grid" | "list">("grid");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-transparent text-foreground relative z-10">
      <SubPageHeader />
      <div className="max-w-6xl mx-auto px-4 pt-20 pb-16">
        <FadeInUp className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-neon font-mono text-sm tracking-widest uppercase mb-2">All Projects</p>
          </div>
          <div className="flex gap-1 border border-border rounded-md p-0.5">
            <button
              onClick={() => setView("grid")}
              className={`p-2 rounded transition-colors ${view === "grid" ? "bg-neon/10 text-neon" : "text-muted-foreground hover:text-foreground"}`}
            >
              <LayoutGrid size={16} />
            </button>
            <button
              onClick={() => setView("list")}
              className={`p-2 rounded transition-colors ${view === "list" ? "bg-neon/10 text-neon" : "text-muted-foreground hover:text-foreground"}`}
            >
              <List size={16} />
            </button>
          </div>
        </FadeInUp>

        {/* Section 1: What I Break / Validated */}
        <FadeInUp delay={0.1} className="mb-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            What I Break<span className="text-neon">/</span>Validated
          </h2>
          {view === "grid" ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {breakProjects.map((p, i) => (
                <ProjectCard key={p.title} project={p} index={i} view="grid" />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {breakProjects.map((p, i) => (
                <ProjectCard key={p.title} project={p} index={i} view="list" />
              ))}
            </div>
          )}
        </FadeInUp>

        {/* Section 2: What I Think / Mastered */}
        <FadeInUp delay={0.2}>
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            What I Think<span className="text-neon">/</span>Mastered
          </h2>
          {view === "grid" ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {thinkProjects.map((p, i) => (
                <ProjectCard key={p.title} project={p} index={i} view="grid" />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {thinkProjects.map((p, i) => (
                <ProjectCard key={p.title} project={p} index={i} view="list" />
              ))}
            </div>
          )}
        </FadeInUp>
      </div>
    </div>
  );
};

export default AllProjects;
