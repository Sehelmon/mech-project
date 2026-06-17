
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export function Paradox() {
  const batteryImg = PlaceHolderImages.find(img => img.id === "battery-illustration")

  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-square md:aspect-video flex items-center justify-center">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-[100px] animate-pulse" />
            <div className="relative text-[10rem] md:text-[14rem] font-headline font-bold text-primary leading-none">
              80%
            </div>
            {batteryImg && (
              <div className="absolute bottom-0 right-0 w-1/2 h-1/2 opacity-30">
                 <Image 
                  src={batteryImg.imageUrl} 
                  alt={batteryImg.description} 
                  width={400} 
                  height={300} 
                  className="object-contain"
                  data-ai-hint="battery illustration"
                />
              </div>
            )}
          </div>
          <div>
            <h2 className="text-4xl font-headline font-bold mb-6">The 80% Capacity Paradox</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              EV batteries are often replaced when capacity drops to around 80%, despite still having substantial usable energy. For driving, they lack the peak power required, but for stationary storage, they are essentially <strong>brand new resources</strong>.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-background border border-border">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-primary font-bold">01</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">80% Retirement Threshold</h3>
                  <p className="text-sm text-muted-foreground">The industry standard for EV decommissioning, yet only the beginning of a battery's total life.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
