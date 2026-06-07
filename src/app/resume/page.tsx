import Link from "next/link";

export default function ResumePage() {
  return (
    <main className="min-h-screen w-full relative overflow-hidden pt-32 pb-32 transition-colors duration-500 selection:bg-accent selection:text-background">
      {/* Background Accent Glow */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-accent/10 blur-[150px] rounded-full pointer-events-none transition-colors duration-500"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Header Action Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6 pb-8 border-b border-border-subtle">
          <div>
            <Link
              href="/"
              className="text-xs font-mono tracking-widest uppercase text-muted hover:text-foreground transition-colors flex items-center gap-2 mb-8 w-fit border border-border-subtle px-4 py-2 rounded-full bg-foreground/5 backdrop-blur-sm"
            >
              <span>←</span> Return Home
            </Link>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-2 text-foreground">
              Hardik Rajput
            </h1>
            <p className="text-accent font-mono text-sm tracking-[0.2em] uppercase">
              Full-Stack Engineer
            </p>

            <div className="flex flex-wrap gap-4 mt-6 font-mono text-xs text-muted uppercase tracking-widest">
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse shadow-[0_0_10px_var(--color-accent)]"></div>{" "}
                Delhi, India
              </span>
              <span className="hidden md:inline opacity-30">•</span>
              <a
                href="mailto:hardikrajput9@gmail.com"
                className="hover:text-accent transition-colors"
              >
                hardikrajput9@gmail.com
              </a>
              <span className="hidden md:inline opacity-30">•</span>
              <span>+91 9811910094</span>
            </div>

            <div className="flex gap-6 mt-4 font-mono text-xs text-muted uppercase tracking-widest">
              <a
                href="https://github.com/Hardik-Rajput-9"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors border-b border-transparent hover:border-foreground pb-1"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/hardikrajput"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors border-b border-transparent hover:border-foreground pb-1"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <a
            href="/resume.pdf"
            download="Hardik_Rajput_Resume.pdf"
            className="group flex items-center gap-3 px-8 py-4 bg-foreground text-background font-bold rounded-full hover:scale-105 transition-all shadow-[0_10px_40px_var(--color-border-subtle)] hover:shadow-[0_0_30px_var(--color-accent)] hover:bg-accent hover:text-background uppercase tracking-widest text-xs"
          >
            <svg
              className="w-5 h-5 group-hover:-translate-y-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
            Download PDF
          </a>
        </div>

        <div className="space-y-24">
          {/* Summary */}
          <section>
            <h2 className="text-xs font-mono tracking-[0.3em] uppercase text-muted mb-6 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-muted"></span> Professional
              Summary
            </h2>
            <p className="text-foreground leading-relaxed text-xl font-light pl-8 md:pl-12 border-l border-border-subtle">
              Full-Stack Engineer with 3+ years of experience building scalable
              web applications, SaaS products, and Web3 protocols. Skilled in
              the MERN stack, Next.js, NestJS, and smart contract optimization.
              Proven ability to own the complete project lifecycle—from client
              requirements and daily operations to delivering robust backend
              architectures and responsive interfaces.
            </p>
          </section>

          {/* Experience Timeline */}
          <section>
            <h2 className="text-xs font-mono tracking-[0.3em] uppercase text-muted mb-8 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-muted"></span> Work Experience
            </h2>

            <div className="relative border-l border-border-subtle ml-4 md:ml-6 space-y-12 pb-4">
              {/* AppSquare Technologies */}
              <div className="relative pl-8 md:pl-12">
                <div className="absolute w-3 h-3 bg-accent rounded-full -left-[6.5px] top-2 shadow-[0_0_15px_var(--color-accent)]"></div>
                <div className="p-8 rounded-3xl border border-border-subtle bg-foreground/5 hover:bg-foreground/10 transition-colors">
                  <div className="flex flex-col md:flex-row justify-between md:items-center mb-4 gap-2">
                    <h3 className="text-2xl font-bold text-foreground">
                      Software Development Engineer - I
                    </h3>
                    <span className="font-mono text-xs text-accent bg-accent/10 px-4 py-1.5 rounded-full border border-accent/20 uppercase tracking-widest">
                      Jan 2026 — Present
                    </span>
                  </div>
                  <p className="text-muted mb-6 font-mono text-sm uppercase tracking-widest">
                    AppSquare
                  </p>
                  <ul className="space-y-4 font-light leading-relaxed text-foreground text-sm md:text-base">
                    <li className="flex items-start gap-3">
                      <span className="text-accent mt-1">▹</span> Developing
                      scalable web applications, REST APIs, and core business
                      modules to support high-volume user traffic.
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-accent mt-1">▹</span> Collaborating
                      with cross-functional teams to streamline feature
                      delivery, resolve bugs, and maintain stable production
                      environments.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Open Weaver */}
              <div className="relative pl-8 md:pl-12">
                <div className="absolute w-3 h-3 bg-background border-2 border-muted rounded-full -left-[6.5px] top-2"></div>
                <div className="p-8 rounded-3xl border border-border-subtle bg-foreground/5 hover:bg-foreground/10 transition-colors">
                  <div className="flex flex-col md:flex-row justify-between md:items-center mb-4 gap-2">
                    <h3 className="text-2xl font-bold text-foreground">
                      Web Developer
                    </h3>
                    <span className="font-mono text-xs text-muted bg-foreground/5 px-4 py-1.5 rounded-full border border-border-subtle uppercase tracking-widest">
                      Oct 2025 — Nov 2025
                    </span>
                  </div>
                  <p className="text-muted mb-6 font-mono text-sm uppercase tracking-widest">
                    Open Weaver
                  </p>
                  <ul className="space-y-4 font-light leading-relaxed text-foreground text-sm md:text-base">
                    <li className="flex items-start gap-3">
                      <span className="text-muted mt-1">▹</span> Operated with
                      full web developer responsibilities during this
                      internship, managing end-to-end engagements for multiple
                      clients—from requirements gathering to final delivery.
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-muted mt-1">▹</span> Built,
                      customized, and maintained responsive websites rapidly
                      using the company’s proprietary drag-and-drop CMS
                      platform.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Finsocial */}
              <div className="relative pl-8 md:pl-12">
                <div className="absolute w-3 h-3 bg-background border-2 border-muted rounded-full -left-[6.5px] top-2"></div>
                <div className="p-8 rounded-3xl border border-border-subtle bg-foreground/5 hover:bg-foreground/10 transition-colors">
                  <div className="flex flex-col md:flex-row justify-between md:items-center mb-4 gap-2">
                    <h3 className="text-2xl font-bold text-foreground">
                      Blockchain Developer
                    </h3>
                    <span className="font-mono text-xs text-muted bg-foreground/5 px-4 py-1.5 rounded-full border border-border-subtle uppercase tracking-widest">
                      Jan 2025 — May 2025
                    </span>
                  </div>
                  <p className="text-muted mb-6 font-mono text-sm uppercase tracking-widest">
                    Finsocial Digital Systems
                  </p>
                  <ul className="space-y-4 font-light leading-relaxed text-foreground text-sm md:text-base">
                    <li className="flex items-start gap-3">
                      <span className="text-muted mt-1">▹</span> Operated with
                      core blockchain developer responsibilities during this
                      internship, engineering secure Solidity smart contracts
                      for decentralized applications.
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-muted mt-1">▹</span> Executed
                      rigorous testing and optimized smart contract logic to
                      significantly reduce transaction gas costs.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Ramp Automation */}
              <div className="relative pl-8 md:pl-12">
                <div className="absolute w-3 h-3 bg-background border-2 border-muted rounded-full -left-[6.5px] top-2"></div>
                <div className="p-8 rounded-3xl border border-border-subtle bg-foreground/5 hover:bg-foreground/10 transition-colors">
                  <div className="flex flex-col md:flex-row justify-between md:items-center mb-4 gap-2">
                    <h3 className="text-2xl font-bold text-foreground">
                      Software Development Engineer - I
                    </h3>
                    <span className="font-mono text-xs text-muted bg-foreground/5 px-4 py-1.5 rounded-full border border-border-subtle uppercase tracking-widest">
                      Sep 2022 — Dec 2024
                    </span>
                  </div>
                  <p className="text-muted mb-6 font-mono text-sm uppercase tracking-widest">
                    Ramp Automation Pvt. Ltd.
                  </p>
                  <ul className="space-y-4 font-light leading-relaxed text-foreground text-sm md:text-base">
                    <li className="flex items-start gap-3">
                      <span className="text-muted mt-1">▹</span> Built
                      high-performance backend APIs and database-driven
                      solutions to support Industrial IoT (IIoT) systems
                      processing continuous data streams.
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-muted mt-1">▹</span> Developed
                      internal business modules integrating with SCADA and PLC
                      data, streamlining deployment pipelines for manufacturing
                      clients.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Progress Women Society */}
              <div className="relative pl-8 md:pl-12">
                <div className="absolute w-3 h-3 bg-background border-2 border-muted rounded-full -left-[6.5px] top-2"></div>
                <div className="p-8 rounded-3xl border border-border-subtle bg-foreground/5 hover:bg-foreground/10 transition-colors">
                  <div className="flex flex-col md:flex-row justify-between md:items-center mb-4 gap-2">
                    <h3 className="text-2xl font-bold text-foreground">
                      Web Developer & Operations Coordinator
                    </h3>
                    <span className="font-mono text-xs text-muted bg-foreground/5 px-4 py-1.5 rounded-full border border-border-subtle uppercase tracking-widest">
                      Dec 2020 — Aug 2022
                    </span>
                  </div>
                  <p className="text-muted mb-6 font-mono text-sm uppercase tracking-widest">
                    Progress Women Society (NGO)
                  </p>
                  <ul className="space-y-4 font-light leading-relaxed text-foreground text-sm md:text-base">
                    <li className="flex items-start gap-3">
                      <span className="text-muted mt-1">▹</span> Architected and
                      built a custom Next.js and NestJS web application from
                      scratch to digitize core operations and centralize member
                      data.
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-muted mt-1">▹</span> Handled daily
                      customer interactions, acting as the primary guide for
                      individuals seeking NGO assistance, significantly reducing
                      manual administrative overhead.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Technical Arsenal */}
          <section>
            <h2 className="text-xs font-mono tracking-[0.3em] uppercase text-muted mb-8 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-muted"></span> Technical Arsenal
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-sm text-foreground">
              <div className="p-8 rounded-3xl border border-border-subtle bg-gradient-to-br from-foreground/5 to-transparent backdrop-blur-sm">
                <strong className="block text-foreground mb-6 uppercase tracking-widest text-xs flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>{" "}
                  Frontend
                </strong>
                <div className="flex flex-wrap gap-3">
                  {[
                    "React.js",
                    "Next.js",
                    "JavaScript",
                    "TypeScript",
                    "Redux",
                    "Tailwind CSS",
                    "HTML",
                    "CSS",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-background border border-border-subtle rounded-lg text-xs shadow-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-8 rounded-3xl border border-border-subtle bg-gradient-to-br from-foreground/5 to-transparent backdrop-blur-sm">
                <strong className="block text-foreground mb-6 uppercase tracking-widest text-xs flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>{" "}
                  Backend
                </strong>
                <div className="flex flex-wrap gap-3">
                  {[
                    "Node.js",
                    "Express.js",
                    "NestJS",
                    "Fastify",
                    "REST APIs",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-background border border-border-subtle rounded-lg text-xs shadow-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-8 rounded-3xl border border-border-subtle bg-gradient-to-br from-foreground/5 to-transparent backdrop-blur-sm">
                <strong className="block text-foreground mb-6 uppercase tracking-widest text-xs flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-purple-500"></span>{" "}
                  Database
                </strong>
                <div className="flex flex-wrap gap-3">
                  {["PostgreSQL", "MongoDB", "Prisma ORM", "SQL"].map(
                    (skill) => (
                      <span
                        key={skill}
                        className="px-4 py-2 bg-background border border-border-subtle rounded-lg text-xs shadow-sm"
                      >
                        {skill}
                      </span>
                    ),
                  )}
                </div>
              </div>

              <div className="p-8 rounded-3xl border border-border-subtle bg-gradient-to-br from-foreground/5 to-transparent backdrop-blur-sm">
                <strong className="block text-foreground mb-6 uppercase tracking-widest text-xs flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-orange-500"></span>{" "}
                  Web3 & Tools
                </strong>
                <div className="flex flex-wrap gap-3">
                  {[
                    "Solidity",
                    "Hardhat",
                    "Ethers.js",
                    "Git",
                    "Docker",
                    "Postman",
                    "Vercel",
                    "CI/CD",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-background border border-border-subtle rounded-lg text-xs shadow-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Education */}
          <section>
            <h2 className="text-xs font-mono tracking-[0.3em] uppercase text-muted mb-8 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-muted"></span> Education
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-8 rounded-3xl border border-border-subtle bg-foreground/5 hover:bg-foreground/10 transition-colors">
                <h3 className="text-xl font-bold mb-2">Master of Science</h3>
                <p className="text-accent font-mono text-xs uppercase tracking-widest mb-6">
                  Computer Science • 2023
                </p>
                <p className="text-muted font-light text-sm">
                  Bir Tikendrajit University
                </p>
              </div>

              <div className="p-8 rounded-3xl border border-border-subtle bg-foreground/5 hover:bg-foreground/10 transition-colors">
                <h3 className="text-xl font-bold mb-2">Bachelors (BCA)</h3>
                <p className="text-muted font-mono text-xs uppercase tracking-widest mb-6">
                  Computer Applications • 2020
                </p>
                <p className="text-muted font-light text-sm">JIMS, GGSIPU</p>
              </div>

              <div className="p-8 rounded-3xl border border-border-subtle bg-foreground/5 hover:bg-foreground/10 transition-colors">
                <h3 className="text-xl font-bold mb-2">B.A. (Hons)</h3>
                <p className="text-muted font-mono text-xs uppercase tracking-widest mb-6">
                  English • 2020
                </p>
                <p className="text-muted font-light text-sm">
                  Delhi University SOL
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
