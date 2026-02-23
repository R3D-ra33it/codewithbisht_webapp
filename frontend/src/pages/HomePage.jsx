import React from "react";

const Section = ({ id, eyebrow, title, children }) => (
  <section
    id={id}
    className="container-page scroll-mt-20 space-y-4 md:space-y-6"
  >
    {eyebrow && (
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-indigo-300">
        {eyebrow}
      </p>
    )}
    {title && (
      <h2 className="text-2xl md:text-3xl font-semibold text-slate-900 dark:text-white">
        {title}
      </h2>
    )}
    {children}
  </section>
);

const Pill = ({ children }) => (
  <span className="inline-flex items-center rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1 text-xs text-slate-200">
    {children}
  </span>
);

const Tag = ({ children }) => (
  <span className="rounded-full bg-slate-900 px-2 py-0.5 text-[11px] font-medium text-slate-300 border border-slate-700">
    {children}
  </span>
);

const Card = ({ children }) => (
  <div className="group rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900/70 via-slate-950 to-slate-950 p-5 md:p-6 shadow-[0_18px_45px_rgba(15,23,42,0.85)] hover:border-indigo-500/70 hover:-translate-y-1 transition-all duration-300">
    {children}
  </div>
);

const timeline = [
  {
    role: "Senior Analyst — Business Transformation",
    company: "Banking & Insurance Sector",
  },
  {
    role: "Business Process Delivery Associate",
    company: "Accenture · Process optimization & automation",
  },
  {
    role: "Senior Analyst",
    company: "Mercer · Financial reporting & analytics",
  },
  {
    role: "Process Associate",
    company: "Genpact · Insurance underwriting operations",
  },
];

const HomePage = () => {
  return (
    <div className="pb-16">
      {/* HERO */}
      <section
        id="hero"
        className="container-page pt-10 md:pt-14 grid gap-10 md:grid-cols-[2.2fr,1.4fr] items-center"
      >
        <div className="space-y-5 md:space-y-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-indigo-300">
            Business Transformation · Automation · Analytics
          </p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-slate-900 dark:text-white leading-tight">
            Transforming business processes with{" "}
            <span className="bg-gradient-to-r from-indigo-300 via-sky-300 to-emerald-300 bg-clip-text text-transparent">
              automation & data intelligence
            </span>
            .
          </h1>
          <p className="text-sm md:text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-xl">
            I&apos;m{" "}
            <span className="font-semibold text-slate-900 dark:text-slate-50">
              Rahul Bisht
            </span>
            , a
            Senior Analyst in Business Transformation helping organizations
            streamline operations, improve decision‑making, and build scalable
            digital solutions using automation, analytics, and modern
            technologies.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-indigo-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-500/40 hover:bg-indigo-400 transition-colors"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/70 px-5 py-2.5 text-sm font-medium text-slate-100 hover:border-indigo-400 hover:bg-slate-900 transition-colors"
            >
              Contact me
            </a>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            <Pill>Senior Business Transformation Analyst</Pill>
            <Pill>Automation Developer</Pill>
            <Pill>Based in Delhi NCR, India</Pill>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="relative">
            <div className="h-40 w-40 md:h-48 md:w-48 rounded-3xl bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 flex items-center justify-center border border-slate-700 shadow-[0_20px_60px_rgba(15,23,42,0.9)] overflow-hidden">
              <div className="h-full w-full">
              <img
                  src="/profile.jpg"   // use this for public folder
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 rounded-2xl bg-slate-900/80 border border-slate-700 px-3 py-2 text-[11px] text-slate-300 backdrop-blur">
              <p className="font-semibold text-slate-100">
                6+ years experience
              </p>
              <p className="text-[10px] text-slate-400">
                Banking · Insurance · Finance
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <Section
        id="about"
        eyebrow="About me"
        title="Blending business understanding with technical execution"
      >
        <div className="grid gap-8 md:grid-cols-[1.7fr,1.3fr]">
          <div className="space-y-3 text-sm md:text-[15px] text-slate-300 leading-relaxed">
            <p>
              I am a{" "}
              <span className="font-semibold text-slate-50">
                Senior Analyst in Business Transformation
              </span>{" "}
              with 6+ years of experience across multinational organizations in
              the insurance, finance, and banking sectors.
            </p>
            <p>
              I specialize in improving operational efficiency through{" "}
              <span className="font-semibold text-slate-50">
                automation, analytics, and process optimization
              </span>
              , partnering with business stakeholders to turn ideas into
              scalable, maintainable solutions.
            </p>
            <p>
              My work focuses on bridging the gap between business needs and
              technology — enabling organizations to work{" "}
              <span className="font-semibold text-slate-50">
                smarter, faster, and more efficiently
              </span>
              .
            </p>
          </div>
          <div className="space-y-4 text-sm text-slate-300">
            <h3 className="text-sm font-semibold text-slate-100">
              Experience highlights
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>✔ Improved operational efficiency via automation & workflows</li>
              <li>✔ Built enterprise dashboards for leadership decision‑making</li>
              <li>✔ Developed SharePoint intranet solutions for collaboration</li>
              <li>✔ Led process transformation initiatives across departments</li>
              <li>✔ Automated HR & policy workflows, reducing manual effort</li>
            </ul>
            <div>
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-[0.16em] mb-1">
                Industries
              </h4>
              <div className="flex flex-wrap gap-2">
                <Tag>Banking</Tag>
                <Tag>Insurance</Tag>
                <Tag>Financial Services</Tag>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* SKILLS */}
      <Section
        id="skills"
        eyebrow="Skills & technologies"
        title="Automation, analytics, and modern development"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <h3 className="text-sm font-semibold text-slate-50 mb-2">
              Automation & low code
            </h3>
            <p className="text-xs text-slate-400 mb-3">
              Designing and automating workflows that remove friction from
              business processes.
            </p>
            <div className="flex flex-wrap gap-1.5 text-[11px] text-slate-200">
              <Tag>Power Automate</Tag>
              <Tag>Power Apps</Tag>
              <Tag>VBA</Tag>
              <Tag>UiPath</Tag>
              <Tag>SharePoint Workflows</Tag>
            </div>
          </Card>
          <Card>
            <h3 className="text-sm font-semibold text-slate-50 mb-2">
              Data & analytics
            </h3>
            <p className="text-xs text-slate-400 mb-3">
              Turning raw data into dashboards, insights, and decisions.
            </p>
            <div className="flex flex-wrap gap-1.5 text-[11px] text-slate-200">
              <Tag>Power BI</Tag>
              <Tag>Python</Tag>
              <Tag>Excel Automation</Tag>
              <Tag>Data Visualization</Tag>
              <Tag>Reporting</Tag>
            </div>
          </Card>
          <Card>
            <h3 className="text-sm font-semibold text-slate-50 mb-2">
              Development
            </h3>
            <p className="text-xs text-slate-400 mb-3">
              Building secure, scalable tools and APIs that sit behind business
              workflows.
            </p>
            <div className="flex flex-wrap gap-1.5 text-[11px] text-slate-200">
              <Tag>Python</Tag>
              <Tag>Django</Tag>
              <Tag>REST APIs</Tag>
              <Tag>React</Tag>
              <Tag>SQL</Tag>
            </div>
          </Card>
          <Card>
            <h3 className="text-sm font-semibold text-slate-50 mb-2">
              Process transformation
            </h3>
            <p className="text-xs text-slate-400 mb-3">
              Mapping, challenging, and redesigning processes for measurable
              impact.
            </p>
            <div className="flex flex-wrap gap-1.5 text-[11px] text-slate-200">
              <Tag>Lean Six Sigma</Tag>
              <Tag>Process Mapping</Tag>
              <Tag>Business Analysis</Tag>
              <Tag>Stakeholder Management</Tag>
            </div>
          </Card>
        </div>
      </Section>

      {/* PROJECTS */}
      <Section
        id="projects"
        eyebrow="Featured projects"
        title="Selected work and impact"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <h3 className="text-sm font-semibold text-slate-50 mb-1">
              Enterprise intranet platform
            </h3>
            <p className="text-xs text-slate-400 mb-2">
              Built a centralized SharePoint intranet improving collaboration
              and document transparency across departments.
            </p>
            <p className="text-[11px] text-slate-400 mb-3">
              <span className="font-semibold text-slate-100">Tools:</span>{" "}
              SharePoint, Power Automate
            </p>
            <p className="text-[11px] text-emerald-300">
              Impact: Improved cross‑team visibility and collaboration.
            </p>
          </Card>
          <Card>
            <h3 className="text-sm font-semibold text-slate-50 mb-1">
              HR policy automation workflow
            </h3>
            <p className="text-xs text-slate-400 mb-2">
              Automated policy review and approval cycles with reminders and
              expiry handling.
            </p>
            <p className="text-[11px] text-slate-400 mb-3">
              <span className="font-semibold text-slate-100">Tools:</span> Power
              Automate
            </p>
            <p className="text-[11px] text-emerald-300">
              Impact: Eliminated manual follow‑ups and improved compliance.
            </p>
          </Card>
          <Card>
            <h3 className="text-sm font-semibold text-slate-50 mb-1">
              Project management dashboard
            </h3>
            <p className="text-xs text-slate-400 mb-2">
              Developed a Power BI dashboard to monitor project performance,
              capacity, and risk.
            </p>
            <p className="text-[11px] text-slate-400 mb-3">
              <span className="font-semibold text-slate-100">Tools:</span> Power
              BI
            </p>
            <p className="text-[11px] text-emerald-300">
              Impact: Enabled leadership‑level decision insights.
            </p>
          </Card>
          <Card>
            <h3 className="text-sm font-semibold text-slate-50 mb-1">
              AI RAG document assistant
            </h3>
            <p className="text-xs text-slate-400 mb-2">
              Built a Retrieval‑Augmented Generation system to query internal
              documents with natural language.
            </p>
            <p className="text-[11px] text-slate-400 mb-3">
              <span className="font-semibold text-slate-100">Tools:</span>{" "}
              Python, LangChain, Vector DB
            </p>
            <p className="text-[11px] text-emerald-300">
              Impact: Faster knowledge retrieval and intelligent search.
            </p>
          </Card>
        </div>
      </Section>

      {/* SERVICES */}
      <Section
        id="services"
        eyebrow="Services I offer"
        title="Where I can help your team"
      >
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <h3 className="text-sm font-semibold text-slate-50 mb-1">
              Business process automation
            </h3>
            <p className="text-xs text-slate-400">
              Design and implement automated workflows that reduce manual effort
              and errors.
            </p>
          </Card>
          <Card>
            <h3 className="text-sm font-semibold text-slate-50 mb-1">
              Data dashboards & insights
            </h3>
            <p className="text-xs text-slate-400">
              Build Power BI and analytics dashboards for operational and
              leadership reporting.
            </p>
          </Card>
          <Card>
            <h3 className="text-sm font-semibold text-slate-50 mb-1">
              SharePoint & digital workplace
            </h3>
            <p className="text-xs text-slate-400">
              Intranet, document hubs, and collaboration spaces tailored to your
              organisation.
            </p>
          </Card>
          <Card>
            <h3 className="text-sm font-semibold text-slate-50 mb-1">
              Workflow optimization
            </h3>
            <p className="text-xs text-slate-400">
              Map, challenge, and redesign processes to remove friction and
              bottlenecks.
            </p>
          </Card>
          <Card>
            <h3 className="text-sm font-semibold text-slate-50 mb-1">
              AI & RAG systems
            </h3>
            <p className="text-xs text-slate-400">
              Prototype and deliver AI‑powered knowledge and document systems.
            </p>
          </Card>
        </div>
      </Section>

      {/* EXPERIENCE */}
      <Section
        id="experience"
        eyebrow="Experience snapshot"
        title="Roles and environments I've worked in"
      >
        <div className="relative border-l border-slate-800 pl-4 md:pl-6 space-y-5">
          {timeline.map((entry, idx) => (
            <div key={entry.role} className="relative">
              <div className="absolute -left-[9px] md:-left-[11px] h-3 w-3 rounded-full bg-indigo-400 shadow-[0_0_0_6px_rgba(79,70,229,0.25)]" />
              <div className="space-y-1 pl-2">
                <p className="text-sm font-semibold text-slate-50">
                  {entry.role}
                </p>
                <p className="text-xs text-slate-400">{entry.company}</p>
              </div>
              {idx !== timeline.length - 1 && (
                <div className="h-6" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* VALUE STATEMENT */}
      <Section id="value" eyebrow="How I work" title="Value statement">
        <Card>
          <p className="text-sm md:text-[15px] text-slate-200 leading-relaxed">
            I combine{" "}
            <span className="font-semibold text-slate-50">
              deep business understanding
            </span>{" "}
            with{" "}
            <span className="font-semibold text-slate-50">
              hands‑on technical expertise
            </span>{" "}
            to design solutions that create{" "}
            <span className="font-semibold text-emerald-300">
              measurable, traceable impact
            </span>
            . From discovery and process mapping to automation, analytics, and
            rollout, I focus on changes that teams can adopt and sustain.
          </p>
        </Card>
      </Section>

      {/* CONTACT */}
      <Section
        id="contact"
        eyebrow="Contact"
        title="Let’s talk about your next transformation"
      >
        <div className="grid gap-6 md:grid-cols-[1.6fr,1.4fr] items-start">
          <div className="space-y-3 text-sm text-slate-300">
            <p>
              Whether you&apos;re a team looking to automate processes, a
              startup building data‑driven workflows, or a leader needing
              better visibility into operations — I&apos;d be happy to
              connect.
            </p>
            <div className="space-y-1 text-sm">
              <p>
                <span className="text-slate-400">Email:</span>{" "}
                <span className="font-medium text-slate-50">
                  i.bishtrahul@gmail.com
                </span>
              </p>
              <p>
                <span className="text-slate-400">LinkedIn:</span>{" "}
                <span className="font-medium text-slate-50">
                www.linkedin.com/in/rahul-bisht-33036816a
                </span>
              </p>
              <p className="text-slate-400 text-xs">
                Location: Delhi NCR, India · Open to opportunities, consulting,
                and collaboration.
              </p>
            </div>
          </div>
          <Card>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400 mb-3">
              Quick note
            </p>
            <p className="text-sm text-slate-200 leading-relaxed">
              Share a brief description of your challenges, the tools you
              already use, and what success looks like. I&apos;ll respond with
              practical options on how we can work together.
            </p>
          </Card>
        </div>
      </Section>
    </div>
  );
};

export default HomePage;

