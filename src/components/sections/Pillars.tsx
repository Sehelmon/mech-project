
import { Car, SunMedium, Recycle } from "lucide-react"

export function Pillars() {
  const pillars = [
    { title: "EV Owners", desc: "List retired batteries and recover residual asset value.", icon: Car, color: "text-primary" },
    { title: "Solar Users", desc: "Purchase affordable energy storage solutions for homes.", icon: SunMedium, color: "text-accent" },
    { title: "Recyclers", desc: "Identify batteries that are ready for material recovery.", icon: Recycle, color: "text-muted-foreground" },
  ]

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-headline font-bold mb-4">The Three Pillars</h2>
          <p className="text-muted-foreground">Our platform bridges the gap between disparate market players.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((p, i) => (
            <div key={i} className="p-8 rounded-2xl bg-secondary/40 border border-border group hover:border-primary/20 transition-all">
              <p.icon className={`w-12 h-12 mb-6 ${p.color}`} />
              <h3 className="text-2xl font-headline font-bold mb-4">{p.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
