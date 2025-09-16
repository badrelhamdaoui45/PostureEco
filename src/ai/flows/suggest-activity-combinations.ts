'use server';

/**
 * @fileOverview A flow that suggests activity combinations based on user needs and demographics.
 *
 * - suggestActivityCombinations - A function that suggests activity combinations.
 * - SuggestActivityCombinationsInput - The input type for the suggestActivityCombinations function.
 * - SuggestActivityCombinationsOutput - The return type for the suggestActivityCombinations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestActivityCombinationsInputSchema = z.object({
  needs: z.string().describe('The specific needs of the user, e.g., improve flexibility, build strength, reduce stress.'),
  demographic: z.string().describe('The demographic of the user, e.g., age, gender, fitness level.'),
});
export type SuggestActivityCombinationsInput = z.infer<typeof SuggestActivityCombinationsInputSchema>;

const SuggestActivityCombinationsOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('A list of suggested activity combinations (Pilates, Nordic Walking, or a mix).'),
  reasoning: z.string().describe('The reasoning behind the suggested activity combinations.'),
});
export type SuggestActivityCombinationsOutput = z.infer<typeof SuggestActivityCombinationsOutputSchema>;

export async function suggestActivityCombinations(input: SuggestActivityCombinationsInput): Promise<SuggestActivityCombinationsOutput> {
  return suggestActivityCombinationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestActivityCombinationsPrompt',
  input: {schema: SuggestActivityCombinationsInputSchema},
  output: {schema: SuggestActivityCombinationsOutputSchema},
  prompt: `You are an AI assistant specialized in suggesting activity combinations for users based on their needs and demographic.

  Given the user's needs: {{{needs}}}
  And their demographic: {{{demographic}}}

  Suggest activity combinations from the following: Pilates, Nordic Walking, or a mix of both.
  Explain the reasoning behind each suggestion.

  Format your response as a JSON object with "suggestions" and "reasoning" fields.
  The "suggestions" field should be a list of strings with the activity combinations.
  The "reasoning" field should explain why those combinations are suitable for the user.
`,
});

const suggestActivityCombinationsFlow = ai.defineFlow(
  {
    name: 'suggestActivityCombinationsFlow',
    inputSchema: SuggestActivityCombinationsInputSchema,
    outputSchema: SuggestActivityCombinationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
