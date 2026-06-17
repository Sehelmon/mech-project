'use server';
/**
 * @fileOverview An advanced AI agent for analyzing battery health metrics and classifying batteries for their optimal next use.
 *
 * - analyzeBatteryLifecycle - A function that handles the battery lifecycle analysis process.
 * - AnalyzeBatteryLifecycleInput - The input type for the analyzeBatteryLifecycle function.
 * - AnalyzeBatteryLifecycleOutput - The return type for the analyzeBatteryLifecycle function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AnalyzeBatteryLifecycleInputSchema = z.object({
  capacityPercentage: z
    .number()
    .min(0)
    .max(100)
    .describe('The current capacity percentage of the battery (0-100).'),
  batteryAge: z.number().min(0).describe('The age of the battery in years.'),
  chargeCycles: z
    .number()
    .min(0)
    .describe('The total number of charge cycles the battery has undergone.'),
  operatingTemp: z
    .number()
    .describe('Average operating temperature in Celsius.'),
  cellChemistry: z
    .enum(['NMC', 'LFP', 'NCA'])
    .describe('The chemical composition of the battery cells.'),
});
export type AnalyzeBatteryLifecycleInput = z.infer<
  typeof AnalyzeBatteryLifecycleInputSchema
>;

const AnalyzeBatteryLifecycleOutputSchema = z.object({
  classification: z
    .enum(['Primary Life', 'Second Life', 'Recycle Only'])
    .describe('The classification of the battery for its next use.'),
  recommendation: z
    .string()
    .describe('A recommendation for the battery\'s optimal next use.'),
  estimatedRemainingCycles: z
    .number()
    .describe('Estimated number of stable cycles remaining before significant degradation.'),
  safetyRisk: z
    .enum(['Low', 'Moderate', 'High'])
    .describe('The assessed safety risk based on age and cycles.'),
  estimatedValue: z
    .string()
    .describe('Estimated resale value in the second-life marketplace (USD).'),
});
export type AnalyzeBatteryLifecycleOutput = z.infer<
  typeof AnalyzeBatteryLifecycleOutputSchema
>;

export async function analyzeBatteryLifecycle(
  input: AnalyzeBatteryLifecycleInput
): Promise<AnalyzeBatteryLifecycleOutput> {
  return analyzeBatteryLifecycleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeBatteryLifecyclePrompt',
  input: { schema: AnalyzeBatteryLifecycleInputSchema },
  output: { schema: AnalyzeBatteryLifecycleOutputSchema },
  prompt: `You are an expert AI diagnostic engineer specializing in Lithium-Ion battery degradation and circular economy logistics.

Your task is to provide a deep technical analysis of a battery based on its telemetry and chemistry.

Classification Logic:
- Primary Life (EV Use): Capacity > 85% AND cycles < 1000.
- Second Life (Storage): Capacity 65% - 85% OR (Capacity > 85% AND cycles > 1000).
- Recycle Only: Capacity < 60% OR significant safety risks (Extreme ages/cycles).

Consider Chemistry:
- LFP batteries typically have higher cycle counts (up to 3000+) than NMC/NCA (approx 1000-1500).
- High operating temperatures (>40C) accelerate degradation.

Input Data:
Chemistry: {{{cellChemistry}}}
Capacity: {{{capacityPercentage}}}%
Age: {{{batteryAge}}} years
Cycles: {{{chargeCycles}}}
Avg Temp: {{{operatingTemp}}}°C

Provide:
1. Classification: Primary Life, Second Life, or Recycle Only.
2. Recommendation: A 2-3 sentence technical justification.
3. Estimated Remaining Cycles: Realistic projection.
4. Safety Risk: Assessment of internal resistance and thermal runaway risk.
5. Estimated Value: Market value for second-life applications (e.g., "$1,200 - $1,500").`,
});

const analyzeBatteryLifecycleFlow = ai.defineFlow(
  {
    name: 'analyzeBatteryLifecycleFlow',
    inputSchema: AnalyzeBatteryLifecycleInputSchema,
    outputSchema: AnalyzeBatteryLifecycleOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
