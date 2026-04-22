import Image from "next/image";

export default function Hero() {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-5xl mx-auto w-full flex flex-col md:flex-row items-center gap-12 pt-20">
        {/* Photo placeholder */}
        <div className="shrink-0">
          <div className="w-48 h-48 md:w-56 md:h-56 rounded-full bg-card border-2 border-border overflow-hidden">
            <Image
              src="/pfp.jpg"
              alt="Kevin Ma"
              width={224}
              height={224}
              className="w-full h-full object-cover"
              priority
            />
          </div>
        </div>

        {/* Text */}
        <div className="text-center md:text-left">
          <p className="text-sm text-accent font-mono mb-2">Hey, I&apos;m</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Kevin Ma<span className="text-accent">.</span>
          </h1>
          <p className="text-lg text-muted max-w-xl leading-relaxed mb-6">
            I&apos;m a senior CS student at Northeastern University. I love building tools
            that make small everyday things just a little faster &mdash; whether it&apos;s a
            Discord bot that spins up game servers on command, a script that checks if your
            dream username is available everywhere, or internal tools that replace hours of
            manual data entry.
          </p>
          <p className="text-muted max-w-xl leading-relaxed mb-8">
            I&apos;ve interned at four companies as a developer and I&apos;m currently
            interning as a fullstack developer at{" "}
            <span className="text-foreground font-medium">D1CE</span>. Also the captain of
            Northeastern&apos;s Varsity VALORANT team.
          </p>
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <a
              href="#contact"
              className="px-6 py-2.5 bg-accent text-white text-sm font-medium rounded-lg hover:opacity-90 transition-opacity"
            >
              Get in touch
            </a>
            <a
              href="#projects"
              className="px-6 py-2.5 border border-border text-sm font-medium rounded-lg hover:bg-card transition-colors"
            >
              View projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
