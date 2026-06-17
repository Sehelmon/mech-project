import { Button } from "@/components/ui/button"
import { BatteryCharging, Recycle, Zap } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,197,94,0.1),transparent_50%)]" />
      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
          <Recycle className="w-4 h-4" />
          <span>The Future of Circular Energy</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-headline font-bold mb-6 tracking-tight leading-tight">
          Second-Life <span className="text-primary">Battery</span> Marketplace
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10">
          Fueling the Circular Economy: Repurposing EV Power for a Sustainable Future with AI-driven health verification.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="h-14 px-10 text-lg font-bold shadow-lg shadow-primary/20" asChild>
            <Link href="#diagnostics">
              Start AI Diagnostic
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="h-14 px-10 text-lg border-primary/20 hover:bg-primary/10" asChild>
            <Link href="#marketplace">
              Explore Assets
            </Link>
          </Button>
        </div>
        
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto opacity-70">
          {[
            { label: "Retired EV Cells", icon: Zap },
            { label: "Home Storage", icon: BatteryCharging },
            { label: "Grid Stability", icon: Zap },
            { label: "Carbon Reduction", icon: Recycle },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <item.icon className="w-6 h-6 text-primary" />
              <span className="text-xs uppercase tracking-widest font-semibold">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
