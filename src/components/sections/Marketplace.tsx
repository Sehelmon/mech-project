
"use client"

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Battery, ShoppingCart, Info } from "lucide-react"

const listings = [
  { id: 1, name: "Tesla Model 3 Pack", capacity: 82, status: "Second Life", price: "$4,200", kwh: 75 },
  { id: 2, name: "Nissan Leaf Module", capacity: 78, status: "Second Life", price: "$1,800", kwh: 40 },
  { id: 3, name: "Chevy Bolt Array", capacity: 85, status: "Second Life", price: "$3,900", kwh: 60 },
  { id: 4, name: "Rivian R1T Cell Pack", capacity: 92, status: "Primary Life", price: "$9,500", kwh: 135 },
  { id: 5, name: "BMW i3 Component", capacity: 55, status: "Recycle Only", price: "$450", kwh: 33 },
  { id: 6, name: "Ford F-150 Lightning Pack", capacity: 81, status: "Second Life", price: "$6,100", kwh: 98 },
]

export function Marketplace() {
  return (
    <section className="py-24 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-4xl font-headline font-bold mb-4">Our Marketplace Solution</h2>
            <p className="text-muted-foreground max-w-xl">
              A Digital Platform Connecting Supply to Sustainable Demand. Purchase certified, pre-owned energy assets for your project.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">Filter</Button>
            <Button variant="outline" size="sm">Sort by Capacity</Button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((item) => (
            <Card key={item.id} className="group hover:border-primary/50 transition-all duration-300">
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                  <Badge 
                    variant={item.status === "Second Life" ? "default" : item.status === "Primary Life" ? "outline" : "destructive"}
                    className={item.status === "Second Life" ? "bg-primary/20 text-primary border-primary/30" : ""}
                  >
                    {item.status}
                  </Badge>
                  <span className="text-lg font-bold text-primary">{item.price}</span>
                </div>
                <CardTitle className="text-xl mt-4 font-headline">{item.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="flex justify-between text-xs mb-1 uppercase font-semibold">
                      <span>Capacity</span>
                      <span>{item.capacity}%</span>
                    </div>
                    <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all ${item.capacity > 70 ? 'bg-primary' : 'bg-destructive'}`} 
                        style={{ width: `${item.capacity}%` }} 
                      />
                    </div>
                  </div>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Energy Density</span>
                  <span className="font-medium text-foreground">{item.kwh} kWh</span>
                </div>
              </CardContent>
              <CardFooter className="pt-0 flex gap-2">
                <Button className="flex-1 gap-2">
                  <ShoppingCart className="w-4 h-4" /> Buy Now
                </Button>
                <Button variant="outline" size="icon">
                  <Info className="w-4 h-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
