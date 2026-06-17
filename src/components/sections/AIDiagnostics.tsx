
"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { analyzeBatteryLifecycle, type AnalyzeBatteryLifecycleOutput } from "@/ai/flows/analyze-battery-lifecycle"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Loader2, BrainCircuit, CheckCircle2, AlertTriangle, Trash2 } from "lucide-react"

const formSchema = z.object({
  capacityPercentage: z.coerce.number().min(0).max(100),
  batteryAge: z.coerce.number().min(0),
  chargeCycles: z.coerce.number().min(0),
})

export function AIDiagnostics() {
  const [result, setResult] = useState<AnalyzeBatteryLifecycleOutput | null>(null)
  const [loading, setLoading] = useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      capacityPercentage: 80,
      batteryAge: 5,
      chargeCycles: 1500,
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true)
    try {
      const output = await analyzeBatteryLifecycle(values)
      setResult(output)
    } catch (error) {
      console.error("AI Analysis failed:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-primary/10 rounded-lg">
              <BrainCircuit className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="text-4xl font-headline font-bold">Intelligent Lifecycle Analyzer</h2>
              <p className="text-muted-foreground">Powered by Gemini AI Diagnostic Engine</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            <Card className="bg-secondary/30">
              <CardHeader>
                <CardTitle>Battery Health Metrics</CardTitle>
                <CardDescription>Enter the telemetry data from your battery management system.</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="capacityPercentage"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Capacity Percentage (%)</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="batteryAge"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Battery Age (Years)</FormLabel>
                            <FormControl>
                              <Input type="number" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="chargeCycles"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Charge Cycles</FormLabel>
                            <FormControl>
                              <Input type="number" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <Button type="submit" className="w-full h-12" disabled={loading}>
                      {loading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Analyzing Cells...
                        </>
                      ) : (
                        "Analyze Health"
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>

            <div className="space-y-6">
              {!result && !loading && (
                <div className="h-full min-h-[300px] flex flex-col items-center justify-center p-8 rounded-2xl border-2 border-dashed border-muted-foreground/20 text-center">
                  <BrainCircuit className="w-12 h-12 text-muted-foreground/30 mb-4" />
                  <p className="text-muted-foreground">Results will appear here after analysis</p>
                </div>
              )}

              {loading && (
                <div className="h-full min-h-[300px] flex flex-col items-center justify-center p-8 rounded-2xl border-2 border-dashed border-primary/20 text-center">
                  <div className="relative">
                    <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                    <BrainCircuit className="absolute inset-0 m-auto w-6 h-6 text-primary" />
                  </div>
                  <p className="mt-4 text-primary font-medium animate-pulse">Running Neural Diagnostic...</p>
                </div>
              )}

              {result && !loading && (
                <Card className={`overflow-hidden border-2 transition-all animate-in fade-in slide-in-from-right-4 duration-500 ${
                  result.classification === 'Primary Life' ? 'border-primary/50 bg-primary/5' : 
                  result.classification === 'Second Life' ? 'border-accent/50 bg-accent/5' : 
                  'border-destructive/50 bg-destructive/5'
                }`}>
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      {result.classification === 'Primary Life' && <CheckCircle2 className="w-5 h-5 text-primary" />}
                      {result.classification === 'Second Life' && <BrainCircuit className="w-5 h-5 text-accent" />}
                      {result.classification === 'Recycle Only' && <Trash2 className="w-5 h-5 text-destructive" />}
                      <CardTitle className="text-xl">Diagnostic Result</CardTitle>
                    </div>
                    <div className={`text-4xl font-headline font-bold ${
                      result.classification === 'Primary Life' ? 'text-primary' : 
                      result.classification === 'Second Life' ? 'text-accent' : 
                      'text-destructive'
                    }`}>
                      {result.classification}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="p-4 rounded-xl bg-background border mb-4">
                      <h4 className="text-sm font-semibold text-muted-foreground uppercase mb-2">AI Recommendation</h4>
                      <p className="leading-relaxed">{result.recommendation}</p>
                    </div>
                    <p className="text-xs text-muted-foreground text-center italic">
                      Diagnostics based on capacity, lifecycle, and chemical degradation heuristics.
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
