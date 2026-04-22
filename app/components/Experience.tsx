const experiences = [
  {
    role: "Fullstack Developer Intern",
    company: "Division One Collegiate eSports",
    location: "Remote",
    date: "Jan 2026 – Present",
    bullets: [
      "Developed and maintained frontend stat displays using Next.js, ensuring player rankings, win rates, and match histories rendered accurately and updated in real time",
      "Integrated Riot Games API to ingest realtime match results and player statistics, powering a live competitive analytics dashboard tracking 200+ collegiate players",
    ],
  },
  {
    role: "Junior ServiceNow Developer",
    company: "Northeastern University ITS",
    location: "Boston, MA",
    date: "Jan 2025 – June 2025",
    bullets: [
      "Built and customized ServiceNow applications using JavaScript, TypeScript, and AngularJS, automating internal IT workflows including ticket routing and approval chains",
      "Led migration from Agent Workspaces to Configurable Workspaces, reducing manual configuration effort by 35%",
    ],
  },
  {
    role: "Fullstack Developer Intern",
    company: "OASIS",
    location: "Boston, MA",
    date: "Sep 2023 – Dec 2023",
    bullets: [
      "Built a fullstack gym partner matching application with Next.js and Firebase, implementing an elo-based rating algorithm for user pairing",
      "Implemented user authentication and profile management with Firebase for a responsive dashboard interface",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "AA Technology",
    location: "Ronkonkoma, NY",
    date: "May 2023 – Sep 2023",
    bullets: [
      "Developed and deployed four internal tools using Java, C#, and SQL Server, automating manual data entry and validation processes",
      "Reduced data entry error rates by building automated input validation and cross-referencing logic across production databases",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold tracking-tight mb-12">
          Experience<span className="text-accent">.</span>
        </h2>

        <div className="space-y-12">
          {experiences.map((exp, i) => (
            <div key={i} className="group">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
                <h3 className="text-lg font-semibold">{exp.role}</h3>
                <span className="text-sm text-muted font-mono">{exp.date}</span>
              </div>
              <p className="text-sm text-accent mb-3">
                {exp.company} &middot; {exp.location}
              </p>
              <ul className="space-y-2">
                {exp.bullets.map((b, j) => (
                  <li key={j} className="text-sm text-muted leading-relaxed pl-4 relative">
                    <span className="absolute left-0 top-2 w-1.5 h-1.5 rounded-full bg-border" />
                    {b}
                  </li>
                ))}
              </ul>
              {i < experiences.length - 1 && (
                <div className="mt-12 border-b border-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
