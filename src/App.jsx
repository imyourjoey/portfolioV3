import ArrowTopRightOnSquareIcon from "./icons/ArrowTopRightOnSquareIcon";
import Reveal from "./Reveal";
import {
  contacts,
  email,
  experience,
  projects,
  resumeUrl,
  techStack,
} from "./data";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

// Each tile gets the pointer position relative to itself, so the light carries across neighbouring tiles.
function moveSpotlight(event) {
  for (const tile of event.currentTarget.querySelectorAll(".spotlight")) {
    const { left, top } = tile.getBoundingClientRect();
    tile.style.setProperty("--x", `${event.clientX - left}px`);
    tile.style.setProperty("--y", `${event.clientY - top}px`);
  }
}

const spotlightHandlers = {
  onPointerMove: moveSpotlight,
  onPointerOver: moveSpotlight, // keeps up when the page scrolls under a still pointer
};

function SectionHeading({ children }) {
  return (
    <Reveal
      as="h2"
      className="mb-5 text-xl font-semibold tracking-[-0.015em] text-ink sm:mb-6 sm:text-2xl"
    >
      {children}
    </Reveal>
  );
}

function Aurora({ className = "" }) {
  return (
    <div className={`aurora ${className}`} aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  );
}

function App() {
  return (
    <div className="relative">
      <Aurora />
      <Aurora className="aurora-end" />

      <main className="relative mx-auto max-w-[860px] px-5">
        <header className="flex flex-col items-center pt-14 text-center sm:pt-20">
          <img
            src="/propic.jpeg"
            alt="Joey Lim"
            width="640"
            height="640"
            className="enter h-36 w-36 rounded-full shadow-[0_1px_2px_rgb(30_60_110/0.06),0_16px_32px_-16px_rgb(30_60_110/0.3)] sm:h-40 sm:w-40"
          />
          <div className="mt-7 max-w-[580px]">
            <h1
              style={{ "--delay": "80ms" }}
              className="enter text-[1.75rem] font-semibold leading-[1.12] tracking-[-0.025em] text-ink md:text-[2.5rem]"
            >
              I&apos;m Joey,
              <br />a fullstack developer.
            </h1>
            <p
              style={{ "--delay": "160ms" }}
              className="enter mt-4 text-balance text-base leading-[1.6] text-[#5f5f64] md:mt-5"
            >
              <span className="text-ink sm:block">
                I&apos;m product-focused, build with AI and pick up new tech
                fast.
              </span>{" "}
              I care about what people actually need, then use the right tools
              to ship it.
            </p>

            <section className="enter mt-6 md:mt-7" style={{ "--delay": "240ms" }}>
              <h2 className="sr-only">Contact Me</h2>
              <div className="flex items-center justify-center gap-2.5">
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex h-11 items-center rounded-[10px] bg-accent px-6 text-[0.938rem] font-medium text-white transition-colors duration-200 hover:bg-accent-hover ${focusRing}`}
                >
                  View resume
                </a>
                <ul className="flex gap-2.5">
                  {contacts.map(({ label, href, Icon }) => (
                    <li key={href}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className={`group relative flex h-11 w-11 items-center justify-center rounded-[10px] bg-tile text-ink ring-1 ring-inset ring-ink/[0.12] transition-colors duration-200 hover:bg-tile-hover hover:ring-ink/20 ${focusRing}`}
                      >
                        <Icon className="h-[1.125rem] w-[1.125rem]" />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute top-full mt-2 rounded-md bg-ink px-2 py-1 text-xs font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                        >
                          {label}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        </header>

        <section className="mt-16 sm:mt-20">
          <SectionHeading>My Experience</SectionHeading>
          <div {...spotlightHandlers} className="spotlight-group">
            <ol className="spotlight divide-y divide-ink/[0.07] rounded-2xl bg-tile px-5 sm:px-8">
              {experience.map(({ company, period, role, description, stack }) => (
                <Reveal
                  as="li"
                  key={company}
                  className="grid gap-4 py-6 sm:grid-cols-[11rem_1fr] sm:gap-8 sm:py-8"
                >
                  <div className="flex items-baseline justify-between gap-4 sm:block">
                    <h3 className="text-[1.063rem] font-semibold leading-6 tracking-[-0.01em] text-ink">
                      {company}
                    </h3>
                    <p className="shrink-0 text-[0.813rem] leading-5 text-ink-muted sm:mt-1">
                      {period}
                    </p>
                  </div>
                  <div>
                    <p className="text-[0.938rem] font-medium leading-6 text-ink">
                      {role}
                    </p>
                    <p className="mt-1.5 text-pretty text-[0.938rem] leading-relaxed text-ink-muted">
                      {description}
                    </p>
                    <ul
                      aria-label="Tools used"
                      className="mt-4 flex flex-wrap gap-1.5"
                    >
                      {stack.map((tool) => (
                        <li
                          key={tool}
                          className="rounded-md bg-[#eef3fa] px-2 py-1 text-xs font-medium text-[#4a5568]"
                        >
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section className="mt-16 sm:mt-20">
          <SectionHeading>My Projects</SectionHeading>
          <ul
            {...spotlightHandlers}
            className="spotlight-group grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4"
          >
            {projects.map(({ name, href, description }, index) => (
              <Reveal as="li" key={href} delay={(index % 2) * 80}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`spotlight group block h-full rounded-2xl bg-tile p-5 transition-shadow duration-300 hover:shadow-[0_8px_24px_-8px_rgb(30_60_110/0.16)] sm:p-6 ${focusRing}`}
                >
                  <h3 className="flex items-center justify-between gap-3 text-[1.063rem] font-semibold tracking-[-0.01em] text-ink">
                    {name}
                    <ArrowTopRightOnSquareIcon className="h-4 w-4 shrink-0 text-ink-muted transition-colors duration-300 group-hover:text-accent-soft" />
                  </h3>
                  <p className="mt-1.5 text-pretty text-[0.938rem] leading-normal text-ink-muted">
                    {description}
                  </p>
                </a>
              </Reveal>
            ))}
          </ul>
        </section>

        <section className="mt-16 sm:mt-20">
          <SectionHeading>My Tech Stack</SectionHeading>
          <div {...spotlightHandlers} className="spotlight-group">
            <ul className="spotlight grid grid-cols-3 gap-y-7 rounded-2xl bg-tile px-3 py-7 sm:grid-cols-9 sm:px-4 sm:py-8">
              {techStack.map(({ name, Icon }, index) => (
                <Reveal
                  as="li"
                  key={name}
                  delay={index * 50}
                  className="flex flex-col items-center gap-2.5 text-center text-xs text-ink-muted"
                >
                  <Icon aria-hidden="true" className="h-6 w-6 text-ink" />
                  {name}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="relative mt-16 border-t border-ink/10 py-6 sm:mt-24">
        <div className="mx-auto flex max-w-[860px] flex-wrap justify-between gap-x-6 gap-y-2 px-5 text-xs text-ink-muted">
          <p>
            © {new Date().getFullYear()} Joey Lim Jun Yi. All rights reserved.
          </p>
          <a
            href={`mailto:${email}`}
            className={`rounded transition-colors duration-200 hover:text-accent ${focusRing}`}
          >
            {email}
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
