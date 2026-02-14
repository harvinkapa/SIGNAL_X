'use server';
/**
 * @fileOverview An AI agent that provides easy-to-understand summaries of the current mesh network status.
 *
 * - summarizeNetworkStatus - A function that handles the network status summarization process.
 * - NetworkStatusInput - The input type for the summarizeNetworkStatus function.
 * - NetworkStatusOutput - The return type for the summarizeNetworkStatus function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const NetworkStatusInputSchema = z.object({
  currentStatus: z
    .string()
    .describe(
      "The current status of the network (e.g., 'Searching devices', 'Broadcasting', 'Message sent', 'Cloud relay active')."
    ),
  nearbyDevices: z
    .array(
      z.object({
        id: z.string().describe('Unique identifier for the device.'),
        status: z.string().describe("Connection status of the device (e.g., 'Connected', 'Disconnected')."),
        signalStrength: z.number().nullable().describe('Signal strength to the device, if available.'),
        lastSeen: z.string().nullable().describe('Timestamp of when the device was last seen.'),
      })
    )
    .describe('A list of nearby devices and their connection status.'),
  messageDeliveryAttempts: z
    .number()
    .describe('The number of times the SOS message has attempted to be delivered.'),
  successfulRelays: z
    .number()
    .describe('The number of successful relays through other devices.'),
  potentialObstacles: z
    .array(z.string())
    .describe(
      "A list of potential obstacles or issues encountered during message delivery (e.g., 'No devices in range', 'Weak signal')."
    ),
});
export type NetworkStatusInput = z.infer<typeof NetworkStatusInputSchema>;

const NetworkStatusOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'An easy-to-understand, AI-generated summary of the current mesh network status, including potential delivery obstacles or successful relays.'
    ),
});
export type NetworkStatusOutput = z.infer<typeof NetworkStatusOutputSchema>;

export async function summarizeNetworkStatus(
  input: NetworkStatusInput
): Promise<NetworkStatusOutput> {
  return summarizeNetworkStatusFlow(input);
}

const networkStatusPrompt = ai.definePrompt({
  name: 'networkStatusPrompt',
  input: { schema: NetworkStatusInputSchema },
  output: { schema: NetworkStatusOutputSchema },
  prompt: `You are an AI assistant tasked with summarizing the current status of a mesh network for emergency SOS messaging.

Your goal is to provide a clear, concise, and easy-to-understand summary for the user, highlighting the current state, any progress in message delivery, successful relays, and any encountered obstacles.

Network Status Report:
- Current Status: {{{currentStatus}}}
- Nearby Devices:
{{#each nearbyDevices}}
  - Device ID: {{{this.id}}}, Status: {{{this.status}}}{{#if this.signalStrength}}, Signal Strength: {{{this.signalStrength}}}{{/if}}{{#if this.lastSeen}}, Last Seen: {{{this.lastSeen}}}{{/if}}
{{/each}}
{{#unless nearbyDevices}}  (No nearby devices detected){{/unless}}
- Message Delivery Attempts: {{{messageDeliveryAttempts}}}
- Successful Relays: {{{successfulRelays}}}
- Potential Obstacles:
{{#each potentialObstacles}}
  - {{{this}}}
{{/each}}
{{#unless potentialObstacles}}  (No significant obstacles detected){{/unless}}

Based on the information above, provide a summary of the network status. Focus on clarity, progress, and any issues affecting message delivery.`,
});

const summarizeNetworkStatusFlow = ai.defineFlow(
  {
    name: 'summarizeNetworkStatusFlow',
    inputSchema: NetworkStatusInputSchema,
    outputSchema: NetworkStatusOutputSchema,
  },
  async (input) => {
    const { output } = await networkStatusPrompt(input);
    return output!;
  }
);
