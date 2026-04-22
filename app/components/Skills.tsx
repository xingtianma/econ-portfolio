"use client";

import { useState } from "react";

type Proficiency = "Advanced" | "Intermediate" | "Beginner";

interface Skill {
  name: string;
  proficiency: Proficiency;
  categories: string[];
}

const categories = ["All", "Statistics", "ML", "Data Engineering", "Visualization"] as const;

const proficiencyConfig: Record<Proficiency, { width: string; color: string; label: string }> = {
  Advanced:     { width: "w-full",  color: "bg-accent",     label: "Advanced" },
  Intermediate: { width: "w-3/5",   color: "bg-accent/60",  label: "Intermediate" },
  Beginner:     { width: "w-1/3",   color: "bg-accent/30",  label: "Beginner" },
};

const skills: Skill[] = [
  // Statistics
  { name: "statsmodels",       proficiency: "Intermediate", categories: ["Statistics"] },
  { name: "SciPy",             proficiency: "Intermediate", categories: ["Statistics"] },
  { name: "Hypothesis Testing",proficiency: "Advanced",     categories: ["Statistics"] },
  { name: "Regression Analysis",proficiency: "Advanced",    categories: ["Statistics"] },
  { name: "A/B Testing",       proficiency: "Intermediate", categories: ["Statistics"] },
  { name: "VIF / Multicollinearity", proficiency: "Intermediate", categories: ["Statistics"] },

  // ML
  { name: "scikit-learn",      proficiency: "Advanced",     categories: ["ML"] },
  { name: "TensorFlow",        proficiency: "Beginner",     categories: ["ML"] },
  { name: "NumPy",             proficiency: "Advanced",     categories: ["ML", "Data Engineering"] },
  { name: "Feature Engineering",proficiency: "Intermediate", categories: ["ML"] },
  { name: "Train/Test Splitting", proficiency: "Advanced",  categories: ["ML", "Statistics"] },
  { name: "Bias Detection",    proficiency: "Intermediate", categories: ["ML", "Statistics"] },

  // Data Engineering
  { name: "Python",            proficiency: "Advanced",     categories: ["Data Engineering"] },
  { name: "pandas",            proficiency: "Advanced",     categories: ["Data Engineering"] },
  { name: "SQL",               proficiency: "Advanced",     categories: ["Data Engineering"] },
  { name: "FRED API",          proficiency: "Intermediate", categories: ["Data Engineering"] },
  { name: "World Bank API",    proficiency: "Intermediate", categories: ["Data Engineering"] },
  { name: "Data Cleaning",     proficiency: "Advanced",     categories: ["Data Engineering"] },

  // Visualization
  { name: "Matplotlib",        proficiency: "Advanced",     categories: ["Visualization"] },
  { name: "Seaborn",           proficiency: "Advanced",     categories: ["Visualization"] },
  { name: "Plotly",            proficiency: "Intermediate", categories: ["Visualization"] },
  { name: "Dashboard Design",  proficiency: "Intermediate", categories: ["Visualization"] },
];

export default function Skills() {
  const [active, setActive] = useState<string>("All");

  const filtered =
    active === "All"
      ? skills
      : skills.filter((s) => s.categories.includes(active));

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          Skills &amp; Tools<span className="text-accent">.</span>
        </h2>
        <p className="text-sm text-muted mb-8">
          Proficiency based on coursework and project depth
        </p>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 text-sm rounded-lg border transition-all duration-200 ${
                active === cat
                  ? "bg-accent text-white border-accent"
                  : "border-border text-muted hover:text-foreground hover:border-foreground/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Proficiency legend */}
        <div className="flex flex-wrap gap-6 mb-8">
          {(Object.entries(proficiencyConfig) as [Proficiency, typeof proficiencyConfig[Proficiency]][]).map(
            ([level, config]) => (
              <div key={level} className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full ${config.color}`} />
                <span className="text-xs text-muted">{config.label}</span>
              </div>
            )
          )}
        </div>

        {/* Skills grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {filtered.map((skill) => (
            <div
              key={skill.name}
              className="group p-4 rounded-xl border border-border bg-card hover:border-accent/40 transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium">{skill.name}</span>
                <span className="text-xs text-muted font-mono">
                  {proficiencyConfig[skill.proficiency].label}
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-border/50 overflow-hidden">
                <div
                  className={`h-full rounded-full ${proficiencyConfig[skill.proficiency].color} ${proficiencyConfig[skill.proficiency].width} transition-all duration-500`}
                />
              </div>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {skill.categories.map((cat) => (
                  <span
                    key={cat}
                    className="text-[10px] font-mono text-muted/70 px-1.5 py-0.5 rounded bg-border/30"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
