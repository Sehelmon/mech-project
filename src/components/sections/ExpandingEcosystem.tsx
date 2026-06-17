
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Sun, ShieldCheck, Recycle } from "lucide-react"

export function ExpandingEcosystem() {
  const cases = [
    {
      title: "Solar Storage",
      desc: "Affordable backup for residential solar installations, making green energy accessible at night.",
      icon: Sun,
      imgId: "solar-storage"
    },
    {
      title: "Grid Support",
      desc: "Peak shaving and load balancing to prevent grid outages during high demand periods.",
      icon: ShieldCheck,
      imgId: "grid-support"
    },
    {
      title: "Sustainability",
      desc: "Extending battery life and reducing raw material waste from the battery manufacturing process.",
      icon: Recycle,
      imgId: "sustainability"
    }
  ]

  return (
    <section className="py-24 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-headline font-bold mb-4">Expanding the Ecosystem</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Beyond the vehicle, these power units transform into critical infrastructure for the modern world.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {cases.map((item, i) => {
            const img = PlaceHolderImages.find(p => p.id === item.imgId)
            return (
              <div key={i} className="group relative overflow-hidden rounded-2xl bg-card border hover:border-primary/40 transition-all">
                <div className="aspect-video relative overflow-hidden">
                  {img && (
                    <Image 
                      src={img.imageUrl} 
                      alt={img.description} 
                      fill 
                      className="object-cover transition-transform group-hover:scale-105"
                      data-ai-hint={img.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 p-3 rounded-xl bg-primary/20 backdrop-blur-md border border-primary/20">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-headline font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
