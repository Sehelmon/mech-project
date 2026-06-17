
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Badge } from "@/components/ui/badge"

export function Technology() {
  const dashboardImg = PlaceHolderImages.find(img => img.id === "dashboard-mockup")

  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-headline font-bold mb-6">Technology Behind It</h2>
            <p className="text-lg text-muted-foreground mb-8">
              VoltLoop is built on a high-performance stack designed for scale, real-time analytics, and secure marketplace transactions.
            </p>
            
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-primary mb-3 text-xs uppercase tracking-widest">Frontend Stack</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Next.js 15</Badge>
                  <Badge variant="secondary">React 19</Badge>
                  <Badge variant="secondary">Tailwind CSS</Badge>
                  <Badge variant="secondary">TypeScript</Badge>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-primary mb-3 text-xs uppercase tracking-widest">Backend & Logic</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Firebase</Badge>
                  <Badge variant="secondary">GenAI / Gemini API</Badge>
                  <Badge variant="secondary">Node.js Server Actions</Badge>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-primary mb-3 text-xs uppercase tracking-widest">Visualization</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Recharts / Chart.js</Badge>
                  <Badge variant="secondary">Lucide Engineering Icons</Badge>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/20 blur-[60px] rounded-full group-hover:bg-primary/30 transition-all" />
            <div className="relative bg-card border rounded-2xl overflow-hidden shadow-2xl">
              {dashboardImg && (
                <Image 
                  src={dashboardImg.imageUrl} 
                  alt={dashboardImg.description} 
                  width={800} 
                  height={600} 
                  className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                  data-ai-hint="dashboard mockup"
                />
              )}
              <div className="absolute bottom-0 left-0 w-full p-4 bg-background/80 backdrop-blur-md border-t">
                <p className="text-xs font-mono">Live Telemetry Visualization - Asset #EV-8842</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
