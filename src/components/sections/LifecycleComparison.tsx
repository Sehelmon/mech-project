
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BatteryFull, BatteryMedium, TrendingUp, Sun, Home, Zap } from "lucide-react"

export function LifecycleComparison() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-headline font-bold mb-4">Problem vs Potential</h2>
          <p className="text-muted-foreground">Understanding the shift from mobility to stability.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="bg-background border-primary/20 border-2 overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <BatteryFull className="w-32 h-32" />
            </div>
            <CardHeader>
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                <Zap className="text-primary-foreground w-6 h-6" />
              </div>
              <CardTitle className="text-3xl font-headline">The First Life</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground italic border-l-4 border-primary pl-4">
                EV batteries are retired at around 80% capacity.
              </p>
              <div className="space-y-4">
                <h4 className="font-semibold flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-primary" /> High Demand For:
                </h4>
                <ul className="grid grid-cols-1 gap-3 text-sm">
                  <li className="flex items-center gap-2 bg-secondary/50 p-2 rounded-md">Peak power delivery</li>
                  <li className="flex items-center gap-2 bg-secondary/50 p-2 rounded-md">Rapid charging cycles</li>
                  <li className="flex items-center gap-2 bg-secondary/50 p-2 rounded-md">Lightweight, compact performance</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-background border-accent/20 border-2 overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <BatteryMedium className="w-32 h-32" />
            </div>
            <CardHeader>
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                <Sun className="text-accent-foreground w-6 h-6" />
              </div>
              <CardTitle className="text-3xl font-headline">The Second Life</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground italic border-l-4 border-accent pl-4">
                Retired batteries can still be used for:
              </p>
              <div className="space-y-4">
                <h4 className="font-semibold flex items-center gap-2">
                  <Home className="w-4 h-4 text-accent" /> Sustainable Applications:
                </h4>
                <ul className="grid grid-cols-1 gap-3 text-sm">
                  <li className="flex items-center gap-2 bg-secondary/50 p-2 rounded-md">Home energy storage</li>
                  <li className="flex items-center gap-2 bg-secondary/50 p-2 rounded-md">Solar energy buffering</li>
                  <li className="flex items-center gap-2 bg-secondary/50 p-2 rounded-md">Grid load stabilization</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
