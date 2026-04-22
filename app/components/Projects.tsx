const projects = [
  {
    title: "Minecord",
    tech: ["JavaScript", "Node.js", "Discord.js", "Proxmox", "Docker"],
    description:
      "A Discord bot that provisions Minecraft servers via slash commands on demand using Proxmox and Docker. Features automated server lifecycle with idle detection, shutting down inactive containers to reduce resource usage.",
    link: "https://github.com/xingtianma",
  },
  {
    title: "Handle Checker",
    tech: ["JavaScript", "Node.js", "X API", "Twitch API"],
    description:
      "A Node.js tool to check username availability across TikTok, Twitch, and X concurrently via async calls. Handles inconsistent platform responses with retry logic, rate limit backoff, and HTML scraping fallbacks.",
    link: "https://github.com/xingtianma",
  },
  {
    title: "Riot Match",
    tech: ["JavaScript", "Node.js", "Riot API"],
    description:
      "A Node.js script using the Riot API to compare two players' match histories and find all shared League of Legends games. Generates direct League of Graphs URLs from match metadata for one-click game breakdowns.",
    link: "https://github.com/xingtianma",
  },
  {
    title: "Visualizing Development with WBGAPI",
    tech: ["Python", "pandas", "Matplotlib", "Seaborn", "World Bank API"],
    description:
      "Benchmarked China's macroeconomic development against global peers using World Bank data. Built a 6-panel economic dashboard covering GDP, inflation, unemployment, fiscal balance, trade, and savings.",
    link: "https://github.com/xingtianma/econ3916/tree/main/Class%203",
  },
  {
    title: "The Architecture of Bias",
    tech: ["Python", "scikit-learn", "pandas", "SciPy"],
    description:
      "Explored sampling bias and dataset splitting strategies using the Titanic dataset. Demonstrated stratified splitting and detected sample ratio mismatch in A/B tests with chi-square testing.",
    link: "https://github.com/xingtianma/econ3916/tree/main/Class%206",
  },
  {
    title: "Causality & Spurious Regression",
    tech: ["Python", "statsmodels", "Plotly", "pandas", "FRED API"],
    description:
      "Investigated spurious correlations in macroeconomic time series using FRED data. Applied VIF analysis and year-over-year transformations to distinguish genuine relationships from trending artifacts.",
    link: "https://github.com/xingtianma/econ3916/tree/main/Class%2010",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold tracking-tight mb-12">
          Projects<span className="text-accent">.</span>
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <a
              key={i}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-6 rounded-xl border border-border bg-card hover:border-accent/50 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-3">
                <svg
                  className="w-5 h-5 text-accent"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                  />
                </svg>
                <svg
                  className="w-4 h-4 text-muted group-hover:text-accent transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </div>

              <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono text-muted px-2 py-1 rounded bg-border/30"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
