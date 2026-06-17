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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Loader2, BrainCircuit, CheckCircle2, AlertTriangle, Trash2, Gauge, Thermometer, Zap, DollarSign, History } from "lucide-react"

const formSchema = z.object({
  capacityPercentage: z.coerce.number().min(0).max(100),
  batteryAge: z.coerce.number().min(0),
  chargeCycles: z.coerce.number().min(0),
  operatingTemp: z.coerce.number(),
  cellChemistry: z.enum(['NMC', 'LFP', 'NCA']),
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
      operatingTemp: 25,
      cellChemistry: 'NMC',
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
    <section className="py-24 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
              <BrainCircuit className="w-4 h-4" />
              <span>State-of-Health (SoH) Diagnostics</span>
            </div>
            <h2 className="text-5xl font-headline font-bold mb-6">Neural Battery Analysis</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our proprietary AI engine uses advanced chemical degradation models to predict the remaining life and financial value of retired EV assets. Skip the manual testing—get a certified health report in seconds.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <Card className="bg-background border-2 border-primary/20 shadow-xl">
                <CardHeader>
                  <CardTitle>Battery Telemetry Input</CardTitle>
                  <CardDescription>Provide the technical specifications from your BMS log.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <FormField
                        control={form.control}
                        name="cellChemistry"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Cell Chemistry</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select chemistry" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="NMC">NMC (Nickel Manganese Cobalt)</SelectItem>
                                <SelectItem value="LFP">LFP (Lithium Iron Phosphate)</SelectItem>
                                <SelectItem value="NCA">NCA (Nickel Cobalt Aluminum)</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="capacityPercentage"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Current Capacity (SoH %)</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Input type="number" {...field} className="pl-10" />
                                <Gauge className="absolute left-3 top-2.5 w-5 h-5 text-muted-foreground" />
                              </div>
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
                              <FormLabel>Age (Years)</FormLabel>
                              <FormControl>
                                <Input type="number" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="operatingTemp"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Avg Temp (°C)</FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <Input type="number" {...field} className="pl-10" />
                                  <Thermometer className="absolute left-3 top-2.5 w-5 h-5 text-muted-foreground" />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <FormField
                        control={form.control}
                        name="chargeCycles"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Total Charge Cycles</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Input type="number" {...field} className="pl-10" />
                                <Zap className="absolute left-3 top-2.5 w-5 h-5 text-muted-foreground" />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button type="submit" className="w-full h-12 text-lg font-bold" disabled={loading}>
                        {loading ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Synthesizing Analysis...
                          </>
                        ) : (
                          "Run AI Diagnostic"
                        )}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>

              <div className="p-6 rounded-2xl bg-secondary/50 border space-y-4">
                <h4 className="font-bold flex items-center gap-2">
                  <BrainCircuit className="w-5 h-5 text-primary" />
                  How it works
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Our model compares your data against a database of 50,000+ retired EV battery packs. We analyze the curve of degradation specifically for <strong>{form.watch('cellChemistry')}</strong> chemistry to determine if the internal resistance is safe for residential storage.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              {!result && !loading && (
                <div className="h-full min-h-[500px] flex flex-col items-center justify-center p-12 rounded-3xl border-4 border-dashed border-muted-foreground/10 text-center bg-background/50">
                  <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mb-6">
                    <BrainCircuit className="w-10 h-10 text-muted-foreground/40" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Ready for Analysis</h3>
                  <p className="text-muted-foreground max-w-sm">Enter your battery telemetry data on the left to generate a comprehensive health report.</p>
                </div>
              )}

              {loading && (
                <div className="h-full min-h-[500px] flex flex-col items-center justify-center p-12 rounded-3xl border-4 border-dashed border-primary/20 text-center bg-primary/5">
                  <div className="relative mb-8">
                    <div className="w-24 h-24 border-8 border-primary/10 border-t-primary rounded-full animate-spin" />
                    <BrainCircuit className="absolute inset-0 m-auto w-10 h-10 text-primary animate-pulse" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Processing Telemetry</h3>
                  <p className="text-primary font-medium">Modeling chemical degradation vectors...</p>
                </div>
              )}

              {result && !loading && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
                  <Card className={`overflow-hidden border-2 shadow-2xl ${
                    result.classification === 'Primary Life' ? 'border-primary' : 
                    result.classification === 'Second Life' ? 'border-accent' : 
                    'border-destructive'
                  }`}>
                    <div className={`p-8 ${
                      result.classification === 'Primary Life' ? 'bg-primary/10' : 
                      result.classification === 'Second Life' ? 'bg-accent/10' : 
                      'bg-destructive/10'
                    }`}>
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            {result.classification === 'Primary Life' && <CheckCircle2 className="w-6 h-6 text-primary" />}
                            {result.classification === 'Second Life' && <BrainCircuit className="w-6 h-6 text-accent" />}
                            {result.classification === 'Recycle Only' && <Trash2 className="w-6 h-6 text-destructive" />}
                            <span className="font-bold uppercase tracking-widest text-sm opacity-70">Analysis Result</span>
                          </div>
                          <h3 className={`text-5xl font-headline font-bold ${
                            result.classification === 'Primary Life' ? 'text-primary' : 
                            result.classification === 'Second Life' ? 'text-accent' : 
                            'text-destructive'
                          }`}>
                            {result.classification}
                          </h3>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className="text-xs font-bold uppercase opacity-50 mb-1">Estimated Value</span>
                          <div className="text-3xl font-bold flex items-center gap-2">
                            <DollarSign className="w-6 h-6 text-primary" />
                            {result.estimatedValue}
                          </div>
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-8 space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-6 rounded-2xl bg-secondary/30 border">
                          <div className="flex items-center gap-3 mb-4">
                            <History className="w-5 h-5 text-primary" />
                            <h4 className="font-bold">Remaining Utility</h4>
                          </div>
                          <div className="text-3xl font-bold mb-1">{result.estimatedRemainingCycles}</div>
                          <p className="text-sm text-muted-foreground">Stable cycles remaining until 60% capacity floor.</p>
                        </div>
                        <div className="p-6 rounded-2xl bg-secondary/30 border">
                          <div className="flex items-center gap-3 mb-4">
                            <AlertTriangle className={`w-5 h-5 ${
                              result.safetyRisk === 'Low' ? 'text-primary' : 
                              result.safetyRisk === 'Moderate' ? 'text-accent' : 
                              'text-destructive'
                            }`} />
                            <h4 className="font-bold">Safety Assessment</h4>
                          </div>
                          <div className="text-3xl font-bold mb-1">{result.safetyRisk} Risk</div>
                          <p className="text-sm text-muted-foreground">Based on thermal stability and cycling stress.</p>
                        </div>
                      </div>

                      <div className="p-6 rounded-2xl bg-background border-2">
                        <h4 className="text-sm font-bold text-primary uppercase mb-3">Technical Recommendation</h4>
                        <p className="text-lg leading-relaxed">{result.recommendation}</p>
                      </div>

                      <div className="flex items-center justify-center gap-4 pt-4 border-t">
                        <Button className="h-12 px-8">List on Marketplace</Button>
                        <Button variant="outline" className="h-12 px-8">Download PDF Report</Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
