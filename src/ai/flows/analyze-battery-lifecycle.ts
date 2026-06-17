'use server';
/**
 * @fileOverview An AI agent for analyzing battery health metrics and classifying batteries for their optimal next use.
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
  prompt: `You are an AI assistant specializing in electric vehicle battery lifecycle analysis.

Your task is to classify a battery based on its health metrics and provide a recommendation for its optimal next use.

Use the following logic for classification:
- IF capacityPercentage is greater than 90, the classification is "Primary Life".
- IF capacityPercentage is between 70 and 85 (inclusive), the classification is "Second Life".
- IF capacityPercentage is below 60, the classification is "Recycle Only".

If the capacity percentage falls outside these specific ranges, make a professional judgment based on general battery knowledge.

For recommendations, consider the following:
- Primary Life: Suitable for continued high-demand EV use, potentially extending warranty.
- Second Life: Ideal for home solar storage, home backup systems, or grid support due to still significant usable energy.
- Recycle Only: Recommend safe and environmentally responsible recycling to recover valuable materials.

Input Metrics:
Capacity Percentage: {{{capacityPercentage}}}%
Battery Age: {{{batteryAge}}} years
Charge Cycles: {{{chargeCycles}}}

Provide the output in the specified JSON format, with a clear classification and a concise recommendation.`,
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
