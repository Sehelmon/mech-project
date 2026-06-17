
export function Roadmap() {
  const steps = [
    { title: "Research", desc: "Chemical analysis & state-of-health modeling." },
    { title: "Prototype", desc: "Mechanical packaging for stationary storage." },
    { title: "AI Logic", desc: "Real-time health telemetry & classification." },
    { title: "Launch", desc: "The decentralized VoltLoop ecosystem." },
  ]

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-headline font-bold mb-4">Project Roadmap</h2>
          <p className="text-muted-foreground">The path to a circular energy economy.</p>
        </div>
        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2" />
          <div className="grid md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-background border-4 border-primary flex items-center justify-center mb-6 font-bold z-10">
                  {i + 1}
                </div>
                <h3 className="text-xl font-headline font-bold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
