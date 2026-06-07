import { client } from "../sanity/lib/client";
import { urlFor } from "../sanity/lib/image";
import Image from "next/image";
import Link from "next/link";

import HeroWrapper from "@/components/canvas/HeroWrapper";
import SkillsCarousel from "@/components/canvas/SkillsCarousel";

interface Project {
  _id: string;
  title: string;
  slug: string;
  overview: string;
  techStack: string[];
  mainImage: any;
}

export default async function Home() {
  const projects = await client.fetch<Project[]>(`
    *[_type == "project"] | order(_createdAt desc) {
      _id, title, "slug": slug.current, overview, techStack, mainImage
    }
  `);

  // Bulletproof Native CSS Glassmorphism
  const glassStyle = {
    backgroundColor: "rgba(150, 150, 150, 0.1)",
    backdropFilter: "blur(8px)",
    WebkitBackdropFilter: "blur(16px)",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
  };

  // High-Impact Career Trajectory Data
  const experiences = [
    {
      id: 1,
      role: "Software Development Engineer - I",
      company: "AppSquare",
      period: "Jan 2026 - Present",
      description:
        "Developing scalable web applications, REST APIs, and core business modules to support high-volume user traffic. Collaborating with cross-functional teams to streamline feature delivery, resolve bugs, and maintain stable production environments.",
    },
    {
      id: 2,
      role: "Web Developer",
      company: "Open Weaver",
      period: "Oct 2025 - Nov 2025",
      description:
        "Operated with full web developer responsibilities during this internship, managing end-to-end engagements for multiple clients—from requirements gathering to final delivery. Built, customized, and maintained responsive websites rapidly using the company’s proprietary drag-and-drop CMS platform.",
    },
    {
      id: 3,
      role: "Blockchain Developer",
      company: "Finsocial Digital Systems",
      period: "Jan 2025 - May 2025",
      description:
        "Operated with core blockchain developer responsibilities during this internship, engineering secure Solidity smart contracts for decentralized applications. Executed rigorous testing and optimized smart contract logic to significantly reduce transaction gas costs.",
    },
    {
      id: 4,
      role: "Software Development Engineer - I",
      company: "Ramp Automation Pvt. Ltd.",
      period: "Sep 2022 - Dec 2024",
      description:
        "Built high-performance backend APIs and database-driven solutions to support Industrial IoT (IIoT) systems processing continuous data streams. Developed internal business modules integrating with SCADA and PLC data, streamlining deployment pipelines for manufacturing clients.",
    },
    {
      id: 5,
      role: "Web Developer & Operations Coordinator",
      company: "Progress Women Society (NGO)",
      period: "Dec 2020 - Aug 2022",
      description:
        "Architected and built a custom Next.js and NestJS web application from scratch to digitize core operations and centralize member data. Handled daily customer interactions, acting as the primary guide for individuals seeking NGO assistance, significantly reducing manual administrative overhead.",
    },
  ];

  return (
    <main className="w-full relative min-h-screen overflow-x-hidden text-foreground bg-transparent">
      {/* THE 3D TOGGLE SWITCH */}
      <input type="checkbox" id="zen-mode" className="hidden peer" />

      {/* THE GLOBAL 3D BACKGROUND */}
      <div className="fixed inset-0 w-full h-screen z-0 pointer-events-none peer-checked:pointer-events-auto transition-all duration-700 opacity-100">
        <HeroWrapper />
      </div>

      {/* --- FLOATING 3D CONTROL BUTTONS --- */}
      <label
        htmlFor="zen-mode"
        className="fixed bottom-6 right-6 z-[60] peer-checked:hidden bg-background text-foreground border border-accent/60 px-6 py-3 rounded-full cursor-pointer shadow-2xl hover:border-accent hover:text-accent transition-all flex items-center gap-3"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
          />
        </svg>
        <span className="font-mono text-[10px] uppercase tracking-widest font-bold">
          Interact with 3D BG
        </span>
      </label>

      <label
        htmlFor="zen-mode"
        className="fixed bottom-6 right-6 z-[60] hidden peer-checked:flex bg-accent text-background px-6 py-3 rounded-full cursor-pointer shadow-2xl hover:bg-foreground hover:text-background transition-all items-center gap-2"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest font-bold">
          Exit 3D Mode
        </span>
        <span className="text-lg leading-none mb-[2px]">x</span>
      </label>

      {/* --- ALL WEBSITE CONTENT --- */}
      <div className="relative z-10 w-full peer-checked:opacity-0 peer-checked:pointer-events-none transition-opacity duration-700 pt-20 pb-16">
        {/* HERO SECTION */}
        <section
          id="hero"
          className="relative w-full min-h-[80vh] flex flex-col items-center justify-center px-4 sm:px-6 pointer-events-none"
        >
          <div
            className="flex flex-col items-center justify-center text-center px-6 py-12 md:px-16 md:py-16 rounded-[2rem] md:rounded-[3rem] max-w-4xl mx-auto pointer-events-auto transition-all hover:border-accent/30"
            style={glassStyle}
          >
            <div
              className="flex items-center gap-3 mb-8 px-4 py-2 rounded-full"
              style={{ border: "1px solid rgba(255,255,255,0.1)" }}
            >
              <div className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent"></span>
              </div>
              <span className="font-mono text-[9px] md:text-[10px] uppercase tracking-widest text-foreground font-bold">
                Open to Opportunities
              </span>
            </div>

            <h1 className="text-[15vw] sm:text-[12vw] md:text-[9vw] font-black tracking-tighter leading-[0.85] uppercase text-foreground drop-shadow-xl mb-6">
              Hardik
              <br />
              Rajput
            </h1>

            <p className="font-mono text-[10px] md:text-xs tracking-[0.4em] uppercase text-accent mb-8 font-bold drop-shadow-md">
              Full-Stack Engineer & Web3 Developer
            </p>

            <p className="text-sm md:text-lg text-foreground font-medium md:font-light leading-relaxed max-w-2xl drop-shadow-md">
              Full-Stack Engineer with 3+ years of experience building scalable
              web applications, SaaS products, and Web3 protocols. Proven
              ability to own the complete project lifecycle—from client
              requirements to delivering robust backend architectures.
            </p>
          </div>
        </section>

        {/* WORKS SECTION */}
        <section
          id="works"
          className="relative w-full bg-transparent px-4 sm:px-6 py-20 transition-colors duration-500"
        >
          <div className="max-w-7xl mx-auto">
            <div className="mb-12 flex justify-center md:justify-start">
              <h2
                className="text-4xl md:text-6xl font-black tracking-tighter text-foreground uppercase px-8 py-4 rounded-3xl w-fit"
                style={glassStyle}
              >
                Deployed{" "}
                <span className="text-accent drop-shadow-none">Works.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              {projects.map((project) => (
                <Link
                  href={`/project/${project.slug}`}
                  key={project._id}
                  className="group block"
                >
                  <div
                    className="relative flex flex-col rounded-[2rem] overflow-hidden hover:-translate-y-2 transition-all duration-500 h-full"
                    style={glassStyle}
                  >
                    <div
                      className="relative w-full aspect-[16/10] overflow-hidden"
                      style={{
                        borderBottom: "1px solid rgba(255,255,255,0.1)",
                      }}
                    >
                      {project.mainImage ? (
                        <Image
                          src={urlFor(project.mainImage).url()}
                          alt={project.title}
                          fill
                          className="object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center font-mono text-muted text-sm">
                          [ NO IMAGE ]
                        </div>
                      )}
                    </div>

                    <div className="relative p-6 md:p-8 flex flex-col flex-grow">
                      <h3 className="text-xl md:text-2xl font-bold mb-3 tracking-tight group-hover:text-accent transition-colors duration-300 text-foreground drop-shadow-md">
                        {project.title}
                      </h3>
                      <p className="text-foreground/90 text-xs md:text-sm font-medium md:font-light mb-6 line-clamp-2 leading-relaxed flex-grow drop-shadow-sm">
                        {project.overview}
                      </p>
                      <div className="flex flex-wrap gap-2 mt-auto">
                        {project.techStack?.map((tech, index) => (
                          <span
                            key={index}
                            className="px-3 py-1.5 text-[9px] md:text-[10px] font-mono rounded-full text-foreground uppercase tracking-widest font-bold"
                            style={{
                              backgroundColor: "rgba(150,150,150,0.1)",
                              border: "1px solid rgba(255,255,255,0.1)",
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section
          id="skills"
          className="relative w-full h-[100vh] bg-transparent px-4 sm:px-6 py-20 transition-colors duration-50"
        >
          <div className="max-w-7xl mx-auto flex flex-col items-center gap-8">
            <h2
              className="text-3xl md:text-5xl font-black tracking-tighter text-foreground uppercase px-8 py-4 rounded-3xl w-fit self-start md:self-center"
              style={glassStyle}
            >
              Architecture{" "}
              <span className="text-accent drop-shadow-none">Stack.</span>
            </h2>

            <div className="w-full h-[80vh] relative overflow-hidden flex flex-col items-center justify-center pointer-events-auto">
              <div className="absolute inset-0 w-full h-full z-10 cursor-grab active:cursor-grabbing">
                <SkillsCarousel />
              </div>
            </div>
            <span className="font-mono text-[9px] md:text-[10px] uppercase tracking-widest text-foreground font-bold">
              Drag 3D Carousel to rotate
            </span>
          </div>
        </section>

        {/* CAREER TRAJECTORY SECTION (THE TIMELINE) */}
        <section
          id="experience"
          className="relative w-full bg-transparent px-4 sm:px-6 py-20 transition-colors duration-500 mt-20"
        >
          <div className="max-w-6xl mx-auto flex flex-col items-center">
            <h2
              className="text-3xl md:text-5xl font-black tracking-tighter text-foreground uppercase px-8 py-4 rounded-3xl w-fit mb-16 self-start md:self-center text-center"
              style={glassStyle}
            >
              Career{" "}
              <span className="text-accent drop-shadow-none">Trajectory.</span>
            </h2>

            <div className="relative w-full">
              {/* The Glowing Central Line */}
              <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-px bg-gradient-to-b from-transparent via-accent/50 to-transparent md:-translate-x-1/2"></div>

              {/* Timeline Nodes */}
              {experiences.map((exp, index) => (
                <div
                  key={exp.id}
                  className={`relative flex flex-col md:flex-row items-center justify-between mb-12 md:mb-20 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                >
                  {/* Glowing Dot */}
                  <div className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full bg-background border-2 border-accent transform -translate-x-[7px] md:-translate-x-1/2 shadow-[0_0_15px_var(--color-accent)] z-10 mt-6 md:mt-0"></div>

                  {/* Empty Spacer for Desktop Layout */}
                  <div className="hidden md:block w-[45%]"></div>

                  {/* The Glass Experience Card */}
                  <div className="w-full md:w-[45%] pl-16 md:pl-0 pointer-events-auto">
                    <div
                      className="relative flex flex-col p-6 md:p-8 rounded-[2rem] transition-transform hover:-translate-y-2 duration-500"
                      style={glassStyle}
                    >
                      <span className="font-mono text-accent text-[10px] md:text-xs tracking-[0.2em] uppercase font-bold mb-2 block drop-shadow-md">
                        {exp.period}
                      </span>
                      <h3 className="text-xl md:text-2xl font-bold text-foreground tracking-tight drop-shadow-md mb-1">
                        {exp.role}
                      </h3>
                      <h4 className="text-xs md:text-sm font-mono text-foreground/60 uppercase tracking-widest mb-4">
                        {exp.company}
                      </h4>
                      <p className="text-foreground/90 text-xs md:text-sm font-medium md:font-light leading-relaxed drop-shadow-sm">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ACADEMIC PEDIGREE SECTION */}
        <section
          id="education"
          className="relative w-full bg-transparent px-4 sm:px-6 py-20 transition-colors duration-500"
        >
          <div className="max-w-6xl mx-auto flex flex-col items-center gap-12">
            <h2
              className="text-3xl md:text-5xl font-black tracking-tighter text-foreground uppercase px-8 py-4 rounded-3xl w-fit self-start md:self-center text-center"
              style={glassStyle}
            >
              Academic{" "}
              <span className="text-accent drop-shadow-none">Background.</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full pointer-events-auto">
              {/* Master's Degree */}
              <div
                className="flex flex-col p-8 rounded-[2rem] hover:-translate-y-2 transition-transform duration-500 group relative overflow-hidden"
                style={glassStyle}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl group-hover:bg-accent/20 transition-colors"></div>
                <span className="font-mono text-accent text-[10px] md:text-xs tracking-[0.2em] uppercase font-bold mb-4 drop-shadow-md">
                  Bir Tikendrajit University
                </span>
                <h3 className="text-xl md:text-2xl font-bold text-foreground tracking-tight drop-shadow-md mb-2">
                  M.Sc. Computer Science
                </h3>
                <span className="font-mono text-accent text-[10px] md:text-xs tracking-[0.2em] uppercase font-bold mb-4 drop-shadow-md">
                  2023
                </span>
                <p className="text-foreground/70 text-xs md:text-sm font-medium leading-relaxed drop-shadow-sm mt-auto pt-4 border-t border-white/10">
                  Advanced computation, system architecture, cryptography,
                  decentralization and algorithmic optimization.
                </p>
              </div>

              {/* Bachelor's 1 */}
              <div
                className="flex flex-col p-8 rounded-[2rem] hover:-translate-y-2 transition-transform duration-500 group relative overflow-hidden"
                style={glassStyle}
              >
                <span className="font-mono text-accent text-[10px] md:text-xs tracking-[0.2em] uppercase font-bold mb-4 drop-shadow-md">
                  JIMS, GGSIPU
                </span>
                <h3 className="text-xl md:text-2xl font-bold text-foreground tracking-tight drop-shadow-md mb-2">
                  B.C.A.
                </h3>
                <span className="font-mono text-accent text-[10px] md:text-xs tracking-[0.2em] uppercase font-bold mb-4 drop-shadow-md">
                  2020
                </span>
                <p className="text-foreground/70 text-xs md:text-sm font-medium leading-relaxed drop-shadow-sm mt-auto pt-4 border-t border-white/10">
                  Bachelor of Computer Applications. Foundational software
                  engineering and database management.
                </p>
              </div>

              {/* Bachelor's 2 */}
              <div
                className="flex flex-col p-8 rounded-[2rem] hover:-translate-y-2 transition-transform duration-500 group relative overflow-hidden"
                style={glassStyle}
              >
                <span className="font-mono text-accent text-[10px] md:text-xs tracking-[0.2em] uppercase font-bold mb-4 drop-shadow-md">
                  Delhi University SOL
                </span>
                <h3 className="text-xl md:text-2xl font-bold text-foreground tracking-tight drop-shadow-md mb-2">
                  B.A. (Hons) English
                </h3>
                <span className="font-mono text-accent text-[10px] md:text-xs tracking-[0.2em] uppercase font-bold mb-4 drop-shadow-md">
                  2020
                </span>
                <p className="text-foreground/70 text-xs md:text-sm font-medium leading-relaxed drop-shadow-sm mt-auto pt-4 border-t border-white/10">
                  Degree focusing on critical analysis, professional
                  communication, and technical writing.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PHILOSOPHY SECTION */}
        <section className="relative w-full bg-transparent px-4 sm:px-6 py-20 flex items-center justify-center transition-colors duration-500">
          <div
            className="max-w-4xl mx-auto w-full text-center p-8 md:p-16 rounded-[2rem] md:rounded-[3rem] pointer-events-auto flex flex-col items-center justify-center"
            style={glassStyle}
          >
            <p className="font-mono text-accent text-xs md:text-sm tracking-[0.3em] uppercase mb-8 font-bold drop-shadow-md">
              Engineering Philosophy
            </p>
            <h2 className="text-xl md:text-3xl lg:text-4xl font-medium md:font-light leading-relaxed mb-12 text-foreground text-pretty drop-shadow-lg">
              "Performance is a business metric. Whether leading a platform
              migration to Next.js or optimizing smart contracts, I engineer
              scalable systems built to drive results."
            </h2>
          </div>
        </section>

        {/* COMMAND CENTER (CONTACT & RESUME) */}
        <section
          id="contact"
          className="relative w-full bg-transparent px-4 sm:px-6 pb-32 transition-colors duration-500"
        >
          <div className="max-w-7xl mx-auto">
            <div
              className="w-full p-8 md:p-16 rounded-[2rem] md:rounded-[3rem] pointer-events-auto flex flex-col lg:flex-row items-center justify-between gap-12"
              style={glassStyle}
            >
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left flex-1">
                <p className="font-mono text-accent text-[10px] md:text-xs tracking-[0.4em] uppercase mb-6 font-bold drop-shadow-md flex items-center gap-3">
                  <span className="w-8 h-[1px] bg-accent hidden lg:block"></span>{" "}
                  Terminal
                </p>
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter text-foreground uppercase drop-shadow-lg mb-6">
                  Initiate <br />
                  <span className="text-accent drop-shadow-none">
                    Protocol.
                  </span>
                </h2>
                <p className="text-foreground/80 text-sm md:text-base font-medium max-w-md drop-shadow-sm">
                  Currently accepting opportunities for Full-Stack and Web3
                  Engineering roles. Let's build the foundation of the
                  decentralized web.
                </p>
              </div>

              <div className="flex flex-col gap-4 w-full lg:w-auto min-w-[280px] md:min-w-[350px]">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full relative group overflow-hidden rounded-[1.5rem] p-[1px] block transition-transform hover:-translate-y-1 duration-300"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-accent via-foreground to-accent opacity-60 group-hover:opacity-100 animate-pulse transition-opacity duration-500"></span>
                  <div className="relative text-accent bg-background/90 dark:bg-black/80 backdrop-blur-2xl px-8 py-6 rounded-[1.5rem] flex items-center justify-center gap-4 transition-all group-hover:bg-transparent group-hover:text-background">
                    <svg
                      className="w-5 h-5 text-inherit"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                      />
                    </svg>
                    <span className="font-mono text-xs md:text-sm uppercase tracking-widest font-bold text-inherit">
                      Download Resume
                    </span>
                  </div>
                </a>

                <div className="grid grid-cols-2 gap-4">
                  <a
                    href="mailto:hardikrajput9@gmail.com"
                    className="flex items-center justify-center border border-accent/60 gap-2 px-6 py-5 rounded-[1.5rem] hover:border-accent hover:text-accent transition-all group"
                  >
                    <svg
                      className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    <span className="font-mono text-[9px] md:text-[10px] uppercase tracking-widest font-bold">
                      Email
                    </span>
                  </a>
                  <a
                    href="https://github.com/Hardik-Rajput-9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center border border-accent/60 justify-center gap-2 px-6 py-5 rounded-[1.5rem] hover:border-accent hover:text-accent transition-all group"
                  >
                    <svg
                      className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                      />
                    </svg>
                    <span className="font-mono text-[9px] md:text-[10px] uppercase tracking-widest font-bold">
                      GitHub
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
