import { client } from "../../../sanity/lib/client";
import { urlFor } from "../../../sanity/lib/image";
import Image from "next/image";
import Link from "next/link";
import HeroWrapper from "@/components/canvas/HeroWrapper";

async function getProject(slug: string) {
  return client.fetch(
    `*[_type == "project" && slug.current == $slug][0] {
      _id, title, overview, techStack, mainImage, liveUrl, githubUrl,
      challenge, architecture, metrics
    }`,
    { slug },
  );
}

export default async function ProjectCaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const project = await getProject(resolvedParams.slug);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-transparent text-foreground font-mono relative z-10">
        <h1>404 - ARCHITECTURE NOT FOUND</h1>
      </div>
    );
  }

  const glassStyle = {
    backgroundColor: "rgba(150, 150, 150, 0.1)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
  };

  return (
    <main className="w-full relative min-h-screen overflow-x-hidden text-foreground bg-transparent selection:bg-accent selection:text-background pt-24 pb-32">
      <div className="fixed inset-0 w-full h-screen z-0 pointer-events-none opacity-100">
        <HeroWrapper />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 flex flex-col gap-12 pointer-events-auto">
        <Link
          href="/"
          className="group flex items-center gap-3 w-fit hover:text-accent transition-colors"
        >
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center border border-border-subtle group-hover:border-accent transition-colors"
            style={glassStyle}
          >
            <svg
              className="w-4 h-4 group-hover:-translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest font-bold">
            Return to Terminal
          </span>
        </Link>

        <header
          className="flex flex-col gap-6 p-8 md:p-16 rounded-[2rem] md:rounded-[3rem]"
          style={glassStyle}
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-foreground/70 font-bold">
              Case Study
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter uppercase drop-shadow-lg text-pretty">
            {project.title}
          </h1>
          <p className="text-sm md:text-lg text-foreground/90 font-medium md:font-light leading-relaxed max-w-3xl drop-shadow-md">
            {project.overview}
          </p>

          <div className="flex flex-wrap gap-4 mt-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 bg-foreground text-background font-bold rounded-full hover:bg-accent transition-colors font-mono text-[10px] uppercase tracking-widest"
              >
                View Live Deployment
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-full hover:text-accent transition-colors font-mono text-[10px] uppercase tracking-widest flex items-center gap-2"
                style={{ border: "1px solid rgba(255, 255, 255, 0.2)" }}
              >
                Inspect Source Code
              </a>
            )}
          </div>
        </header>

        {/* DYNAMIC METRICS GRID */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.metrics.map((metric: any, index: number) => (
              <div
                key={index}
                className="p-8 rounded-[2rem] flex flex-col items-center justify-center text-center group hover:-translate-y-2 transition-transform duration-500"
                style={glassStyle}
              >
                <h3 className="text-4xl md:text-5xl font-black text-accent mb-2 drop-shadow-lg group-hover:scale-110 transition-transform">
                  {metric.value}
                </h3>
                <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/80 font-bold">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        )}

        {project.mainImage && (
          <div
            className="w-full aspect-video relative rounded-[2rem] overflow-hidden p-2"
            style={glassStyle}
          >
            <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden bg-black/50">
              <Image
                src={urlFor(project.mainImage).url()}
                alt={`${project.title} Architecture`}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        )}

        {/* DYNAMIC ARCHITECTURE BREAKDOWN */}
        <div
          className="grid grid-cols-1 lg:grid-cols-3 gap-12 p-8 md:p-16 rounded-[2rem] md:rounded-[3rem]"
          style={glassStyle}
        >
          <div className="lg:col-span-2 flex flex-col gap-8">
            <div>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <span className="text-accent">01 //</span> The Challenge
              </h2>
              {/* Renders dynamic text from Sanity */}
              <p className="text-foreground/80 leading-relaxed font-medium md:font-light text-sm md:text-base text-pretty whitespace-pre-line">
                {project.challenge || "Architecture challenge data pending."}
              </p>
            </div>

            <div className="w-full h-px bg-white/10 dark:bg-white/5"></div>

            <div>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <span className="text-accent">02 //</span> System Architecture
              </h2>
              {/* Renders dynamic text from Sanity */}
              <p className="text-foreground/80 leading-relaxed font-medium md:font-light text-sm md:text-base text-pretty whitespace-pre-line">
                {project.architecture || "System architecture data pending."}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:border-l lg:border-white/10 lg:pl-12">
            <h2 className="text-lg font-bold font-mono uppercase tracking-widest text-foreground/50">
              Deployed Stack
            </h2>
            <div className="flex flex-col gap-3">
              {project.techStack?.map((tech: string, index: number) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                  <span className="font-mono text-[11px] uppercase tracking-widest font-bold">
                    {tech}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-12">
          <Link
            href="/"
            className="px-8 py-4 rounded-full hover:bg-foreground hover:text-background transition-colors font-mono text-[10px] uppercase tracking-widest font-bold"
            style={glassStyle}
          >
            Close Protocol [X]
          </Link>
        </div>
      </div>
    </main>
  );
}
