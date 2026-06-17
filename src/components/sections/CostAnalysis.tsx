
"use client"

import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer, CartesianGrid, Tooltip, Legend } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const data = [
  { name: "New EV Battery", cost: 175 },
  { name: "VoltLoop Second-Life", cost: 75 },
]

const chartConfig = {
  cost: {
    label: "Cost per kWh ($)",
    color: "hsl(var(--primary))",
  },
}

export function CostAnalysis() {
  return (
    <section className="py-24 bg-secondary/10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-headline font-bold mb-6">Cost Benefits Analysis</h2>
            <p className="text-lg text-muted-foreground mb-6">
              Transitioning to Second-Life energy storage isn't just a win for the environment—it's a massive financial advantage for homeowners and grid operators.
            </p>
            <div className="p-6 rounded-2xl bg-primary/10 border border-primary/20 mb-8">
              <p className="text-2xl font-bold text-primary mb-2">Save up to 60%</p>
              <p className="text-muted-foreground">"Repurposed batteries can reduce storage costs by up to 60% compared to brand new stationary storage units."</p>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between border-b pb-2">
                <span className="text-muted-foreground">New Battery (per kWh)</span>
                <span className="font-bold">$150 - $200</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-muted-foreground">Second-Life Battery (per kWh)</span>
                <span className="font-bold text-primary">$60 - $90</span>
              </div>
            </div>
          </div>
          
          <div className="bg-card p-8 rounded-2xl border">
            <h3 className="text-center font-bold mb-6 text-sm uppercase tracking-widest text-muted-foreground">Average Cost Comparison (USD/kWh)</h3>
            <div className="h-[300px] w-full">
              <ChartContainer config={chartConfig}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                    <XAxis 
                      dataKey="name" 
                      stroke="#888888" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                    />
                    <YAxis 
                      stroke="#888888" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                      tickFormatter={(value) => `$${value}`} 
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar 
                      dataKey="cost" 
                      fill="var(--color-cost)" 
                      radius={[6, 6, 0, 0]} 
                      barSize={60}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
