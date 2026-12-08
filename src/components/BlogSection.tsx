import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Construction } from "lucide-react";
import BlogCover from "@/components/blog/BlogCover";
import ComingSoonCard from "@/components/blog/ComingSoonCard";
import { blogPosts } from "@/data/blogPosts";
import { upcomingPosts } from "@/data/upcomingPosts";

const featuredPost = blogPosts.find(
  (post) => post.slug === "scalable-test-automation-framework",
);
const preview = upcomingPosts
  .filter((post) => post.title !== featuredPost?.title)
  .slice(0, 2);

const BlogSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });

  return (
    <section id="blog" className="section-padding relative">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-neon font-mono text-sm tracking-widest uppercase mb-2">
            Blog
          </p>
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <h2 className="text-4xl md:text-5xl font-bold">Knowledge Hub</h2>
            <Link
              to="/blog"
              className="text-sm font-mono text-neon hover:opacity-80 transition-opacity inline-flex items-center gap-2 group"
            >
              Explore blog
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-3 mb-10">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-widest uppercase text-neon bg-neon/10 border border-neon/40 px-2.5 py-1 rounded">
              <Construction size={12} /> More Articles Coming Soon
            </span>
            <span className="text-[10px] font-mono tracking-widest uppercase text-muted-foreground bg-muted/30 border border-border px-2.5 py-1 rounded">
              Work in Progress
            </span>
            <p className="text-sm text-muted-foreground max-w-xl">
              The first QA and Test Automation guide is now available. More
              practical articles are in preparation.
            </p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {featuredPost && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-80px" }}
              transition={{ duration: 0.5 }}
              className="h-full"
            >
              <Link
                to={`/blog/${featuredPost.slug}`}
                aria-label={`Read ${featuredPost.title}`}
                className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card/60 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-neon/50 hover:shadow-[0_0_24px_hsl(72_100%_50%/0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon"
              >
                <BlogCover
                  post={featuredPost}
                  className="transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
                    <span>{featuredPost.date}</span>
                    <span>{featuredPost.readTime}</span>
                    <span className="rounded border border-neon/30 bg-neon/10 px-2 py-0.5 font-mono uppercase tracking-wider text-neon">
                      Featured
                    </span>
                  </div>
                  <h3 className="mb-2 text-lg font-semibold leading-tight transition-colors group-hover:text-neon">
                    {featuredPost.title}
                  </h3>
                  <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                    {featuredPost.excerpt}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-neon">
                    Read full article
                    <ArrowRight
                      size={14}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            </motion.div>
          )}
          {preview.map((post, i) => (
            <ComingSoonCard
              key={post.title}
              post={post}
              index={i + (featuredPost ? 1 : 0)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
